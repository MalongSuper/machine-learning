const http = require("node:http");
const { spawn } = require("node:child_process");
const { readFile, readdir, stat } = require("node:fs/promises");
const fs = require("node:fs");
const path = require("node:path");

const root = __dirname;
const publicRoot = path.join(root, "public");
const datasetsRoot = path.join(root, "datasets");
const modelsRoot = path.join(root, "models");
const mlServiceScript = path.join(root, "ml_service.py");
const port = Number(process.env.PORT) || 3000;
const maxUploadBytes = 25 * 1024 * 1024;
const huggingFaceRowLimit = 10_000;

fs.mkdirSync(modelsRoot, { recursive: true });

function runMlService(params) {
  return new Promise((resolve, reject) => {
    const input = JSON.stringify(params);
    const child = spawn("python3", [mlServiceScript], { stdio: ["pipe", "pipe", "pipe"] });
    let stdout = "";
    let stderr = "";
    child.stdout.on("data", (chunk) => { stdout += chunk.toString("utf8"); });
    child.stderr.on("data", (chunk) => { stderr += chunk.toString("utf8"); });
    child.on("error", reject);
    child.on("close", (code) => {
      if (code !== 0) {
        reject(new Error(stderr.trim() || `ML service exited with code ${code}`));
        return;
      }
      try {
        resolve(JSON.parse(stdout));
      } catch (error) {
        reject(new Error(`Invalid JSON from ML service: ${stdout.trim() || stderr.trim()}`));
      }
    });
    child.stdin.end(input);
  });
}

const mimeTypes = {
  ".css": "text/css; charset=utf-8",
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".png": "image/png",
};

function sendJson(response, status, value) {
  response.writeHead(status, { "content-type": "application/json; charset=utf-8" });
  response.end(JSON.stringify(value));
}

async function readJson(request) {
  const chunks = [];
  let size = 0;
  for await (const chunk of request) {
    size += chunk.length;
    if (size > 64 * 1024) {
      throw new Error("Request body is too large.");
    }
    chunks.push(chunk);
  }
  return JSON.parse(Buffer.concat(chunks).toString("utf8"));
}

function csvEscape(value) {
  const text = value == null ? "" : String(value);
  return /[",\r\n]/.test(text) ? `"${text.replaceAll('"', '""')}"` : text;
}

function objectsToCsv(rows) {
  if (!rows.length) {
    throw new Error("The selected dataset contains no rows.");
  }
  const columns = [...new Set(rows.flatMap((row) => Object.keys(row)))];
  return [
    columns.map(csvEscape).join(","),
    ...rows.map((row) => columns.map((column) => csvEscape(row[column])).join(",")),
  ].join("\n");
}

function extractFirstCsv(archive) {
  return new Promise((resolve, reject) => {
    const script = [
      "import sys, zipfile",
      "with zipfile.ZipFile(sys.stdin.buffer) as archive:",
      "    candidates = sorted(name for name in archive.namelist() if name.lower().endswith('.csv') and not name.startswith('__MACOSX/'))",
      "    if not candidates:",
      "        raise ValueError('The downloaded archive does not contain a CSV file.')",
      "    sys.stdout.buffer.write(archive.read(candidates[0]))",
    ].join("\n");
    const child = spawn("python3", ["-c", script], { stdio: ["pipe", "pipe", "pipe"] });
    const stdout = [];
    const stderr = [];
    let outputBytes = 0;
    child.stdout.on("data", (chunk) => {
      outputBytes += chunk.length;
      if (outputBytes > maxUploadBytes) {
        child.kill();
        reject(new Error("The extracted CSV exceeds the 25 MB import limit."));
        return;
      }
      stdout.push(chunk);
    });
    child.stderr.on("data", (chunk) => stderr.push(chunk));
    child.on("error", reject);
    child.on("close", (code) => {
      if (code !== 0) {
        reject(new Error(Buffer.concat(stderr).toString("utf8").trim() || "Could not read the Kaggle dataset archive."));
      } else {
        resolve(Buffer.concat(stdout).toString("utf8"));
      }
    });
    child.stdin.end(archive);
  });
}

async function importKaggle(datasetId) {
  const match = /^([a-zA-Z0-9_-]+)\/([a-zA-Z0-9_-]+)$/.exec(datasetId);
  if (!match) {
    throw new Error("Enter a Kaggle dataset ID in owner/dataset-name format.");
  }
  const { KAGGLE_USERNAME, KAGGLE_KEY } = process.env;
  if (!KAGGLE_USERNAME || !KAGGLE_KEY) {
    throw new Error("Set KAGGLE_USERNAME and KAGGLE_KEY in the server environment to import from Kaggle.");
  }

  const [owner, slug] = match;
  const response = await fetch(
    `https://www.kaggle.com/api/v1/datasets/download/${encodeURIComponent(owner)}/${encodeURIComponent(slug)}`,
    {
      headers: {
        authorization: `Basic ${Buffer.from(`${KAGGLE_USERNAME}:${KAGGLE_KEY}`).toString("base64")}`,
      },
      signal: AbortSignal.timeout(60_000),
    },
  );
  if (!response.ok) {
    throw new Error(`Kaggle returned ${response.status}. Check the dataset ID and your Kaggle API credentials.`);
  }
  const archive = Buffer.from(await response.arrayBuffer());
  if (archive.length > maxUploadBytes) {
    throw new Error("The Kaggle download exceeds the 25 MB import limit.");
  }
  const csv = await extractFirstCsv(archive);
  return { csv, name: `${slug}.csv` };
}

async function importHuggingFace(datasetId) {
  if (!/^[\w.-]+\/[\w.-]+$/.test(datasetId)) {
    throw new Error("Enter a Hugging Face dataset ID in owner/dataset-name format.");
  }

  const query = new URLSearchParams({ dataset: datasetId });
  const splitsResponse = await fetch(`https://datasets-server.huggingface.co/splits?${query}`, {
    signal: AbortSignal.timeout(30_000),
  });
  if (!splitsResponse.ok) {
    throw new Error(`Hugging Face could not find or access "${datasetId}" (HTTP ${splitsResponse.status}).`);
  }
  const splitsData = await splitsResponse.json();
  const firstSplit = splitsData.splits?.[0];
  if (!firstSplit) {
    throw new Error("Hugging Face did not report any available dataset splits.");
  }

  const reportedRows = Number(firstSplit.num_examples ?? firstSplit.num_rows);
  const totalRows = Number.isFinite(reportedRows) ? reportedRows : null;
  const rowLimit = totalRows == null ? huggingFaceRowLimit : Math.min(totalRows, huggingFaceRowLimit);
  const rows = [];
  for (let offset = 0; offset < rowLimit; offset += 100) {
    const requestedLength = Math.min(100, rowLimit - offset);
    const params = new URLSearchParams({
      dataset: datasetId,
      config: firstSplit.config,
      split: firstSplit.split,
      offset: String(offset),
      length: String(requestedLength),
    });
    const response = await fetch(`https://datasets-server.huggingface.co/rows?${params}`, {
      signal: AbortSignal.timeout(30_000),
    });
    if (!response.ok) {
      throw new Error(`Hugging Face could not load dataset rows (HTTP ${response.status}).`);
    }
    const page = await response.json();
    const pageRows = page.rows || [];
    rows.push(...pageRows.map((item) => item.row));
    if (pageRows.length < requestedLength) break;
  }
  if (!rows.length) {
    throw new Error("Hugging Face returned no rows for the first available split.");
  }
  const note = totalRows != null && totalRows > rows.length
    ? `Loaded the first ${rows.length.toLocaleString()} of ${totalRows.toLocaleString()} rows from ${firstSplit.config}/${firstSplit.split}.`
    : totalRows == null && rows.length === huggingFaceRowLimit
      ? `Loaded the first ${rows.length.toLocaleString()} rows from ${firstSplit.config}/${firstSplit.split}; more rows may be available.`
      : `Loaded ${rows.length.toLocaleString()} rows from ${firstSplit.config}/${firstSplit.split}.`;
  return {
    csv: objectsToCsv(rows),
    name: `${datasetId.replace("/", "-")}.csv`,
    note,
  };
}

async function handleApi(request, response, url) {
  if (request.method === "GET" && url.pathname === "/api/samples") {
    const files = await readdir(datasetsRoot);
    const samples = [];
    for (const name of files.filter((file) => file.toLowerCase().endsWith(".csv")).sort()) {
      const details = await stat(path.join(datasetsRoot, name));
      samples.push({ name, size: details.size });
    }
    sendJson(response, 200, samples);
    return;
  }

  if (request.method === "GET" && url.pathname.startsWith("/api/samples/")) {
    const name = decodeURIComponent(url.pathname.slice("/api/samples/".length));
    if (path.basename(name) !== name || !name.toLowerCase().endsWith(".csv")) {
      sendJson(response, 400, { error: "Invalid sample dataset name." });
      return;
    }
    const csv = await readFile(path.join(datasetsRoot, name), "utf8");
    response.writeHead(200, {
      "content-type": "text/csv; charset=utf-8",
      "x-dataset-name": encodeURIComponent(name),
    });
    response.end(csv);
    return;
  }

  if (request.method === "POST" && url.pathname === "/api/import") {
    const body = await readJson(request);
    const provider = body.provider;
    const datasetId = typeof body.datasetId === "string" ? body.datasetId.trim() : "";
    if (!datasetId) {
      sendJson(response, 400, { error: "Enter a dataset ID." });
      return;
    }
    if (provider !== "kaggle" && provider !== "huggingface") {
      sendJson(response, 400, { error: "Select Kaggle or Hugging Face." });
      return;
    }
    const result = provider === "kaggle"
      ? await importKaggle(datasetId)
      : await importHuggingFace(datasetId);
    sendJson(response, 200, result);
    return;
  }

  if (request.method === "GET" && url.pathname === "/api/ml/algorithms") {
    const result = await runMlService({ command: "list_algorithms" });
    sendJson(response, 200, result);
    return;
  }

  if (request.method === "GET" && url.pathname === "/api/ml/datasets") {
    const result = await runMlService({ command: "list_datasets" });
    sendJson(response, 200, result);
    return;
  }

  if (request.method === "POST" && url.pathname === "/api/ml/train") {
    const body = await readJson(request);
    const result = await runMlService({ command: "train", ...body });
    const status = result.success ? 200 : 400;
    sendJson(response, status, result);
    return;
  }

  if (request.method === "POST" && url.pathname === "/api/ml/predict") {
    const body = await readJson(request);
    const result = await runMlService({ command: "predict", ...body });
    const status = result.success ? 200 : 400;
    sendJson(response, status, result);
    return;
  }

  sendJson(response, 404, { error: "API route not found." });
}

async function serveStatic(response, pathname) {
  const requestedPath = pathname === "/" ? "/index.html" : decodeURIComponent(pathname);
  const isCoverImage = requestedPath === "/cover.png";
  const filePath = isCoverImage
    ? path.join(root, "cover.png")
    : path.resolve(publicRoot, `.${requestedPath}`);
  if (!isCoverImage && !filePath.startsWith(`${publicRoot}${path.sep}`)) {
    response.writeHead(403);
    response.end("Forbidden");
    return;
  }
  try {
    const content = await readFile(filePath);
    response.writeHead(200, {
      "content-type": mimeTypes[path.extname(filePath)] || "application/octet-stream",
      "x-content-type-options": "nosniff",
    });
    response.end(content);
  } catch (error) {
    if (error.code === "ENOENT") {
      response.writeHead(404);
      response.end("Not found");
      return;
    }
    throw error;
  }
}

const server = http.createServer(async (request, response) => {
  try {
    const url = new URL(request.url, `http://${request.headers.host || "localhost"}`);
    if (url.pathname.startsWith("/api/")) {
      await handleApi(request, response, url);
    } else if (request.method === "GET") {
      await serveStatic(response, url.pathname);
    } else {
      sendJson(response, 405, { error: "Method not allowed." });
    }
  } catch (error) {
    if (!response.headersSent) {
      sendJson(response, 500, { error: error.message || "The request failed." });
    } else {
      response.destroy(error);
    }
  }
});

server.listen(port, () => {
  console.log(`Dataset explorer ready at http://localhost:${port}`);
});
