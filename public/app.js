const pageSize = 20;
const missingMarkers = new Set(["", "na", "n/a", "null", "none", "nan", "undefined"]);

const elements = {
  homeScreen: document.querySelector("#home-screen"),
  introductionScreen: document.querySelector("#introduction-screen"),
  simulatorScreen: document.querySelector("#simulator-screen"),
  learningScreen: document.querySelector("#learning-screen"),
  learningTitle: document.querySelector("#learning-title"),
  sidebarLinks: document.querySelectorAll("[data-sidebar-page]"),
  backToMenu: document.querySelector("#back-to-menu"),
  fileInput: document.querySelector("#file-input"),
  sampleSelect: document.querySelector("#sample-select"),
  sampleLoad: document.querySelector("#sample-load"),
  providerSelect: document.querySelector("#provider-select"),
  datasetId: document.querySelector("#dataset-id"),
  catalogForm: document.querySelector("#catalog-form"),
  catalogHint: document.querySelector("#catalog-hint"),
  notice: document.querySelector("#notice"),
  workspace: document.querySelector("#workspace"),
  datasetName: document.querySelector("#dataset-name"),
  importNote: document.querySelector("#import-note"),
  summaryGrid: document.querySelector("#summary-grid"),
  qualitySummary: document.querySelector("#quality-summary"),
  qualityBody: document.querySelector("#quality-body"),
  targetSelect: document.querySelector("#target-select"),
  dataHead: document.querySelector("#data-head"),
  dataBody: document.querySelector("#data-body"),
  pageCaption: document.querySelector("#page-caption"),
  pageIndicator: document.querySelector("#page-indicator"),
  previousPage: document.querySelector("#previous-page"),
  nextPage: document.querySelector("#next-page"),
};

let dataset = null;
let currentPage = 0;
let selectedTarget = "";

function showNotice(message, kind = "success") {
  elements.notice.textContent = message;
  elements.notice.dataset.kind = kind;
  elements.notice.hidden = false;
}

function clearNotice() {
  elements.notice.hidden = true;
  elements.notice.textContent = "";
}

function isMissing(value) {
  return value == null || missingMarkers.has(String(value).trim().toLowerCase());
}

function parseCsv(text) {
  const input = text.replace(/^\uFEFF/, "");
  const records = [];
  let record = [];
  let field = "";
  let quoted = false;

  for (let index = 0; index < input.length; index += 1) {
    const character = input[index];
    if (quoted) {
      if (character === '"' && input[index + 1] === '"') {
        field += '"';
        index += 1;
      } else if (character === '"') {
        quoted = false;
      } else {
        field += character;
      }
    } else if (character === '"' && field.length === 0) {
      quoted = true;
    } else if (character === ",") {
      record.push(field);
      field = "";
    } else if (character === "\n" || character === "\r") {
      if (character === "\r" && input[index + 1] === "\n") index += 1;
      record.push(field);
      if (record.some((value) => value !== "")) records.push(record);
      record = [];
      field = "";
    } else {
      field += character;
    }
  }

  if (quoted) throw new Error("The CSV contains an unclosed quoted field.");
  if (field !== "" || record.length) {
    record.push(field);
    if (record.some((value) => value !== "")) records.push(record);
  }
  if (records.length < 2) throw new Error("The CSV must include a header row and at least one data row.");

  const headers = records[0].map((header, index) => {
    const name = header.trim() || `Column ${index + 1}`;
    return name;
  });
  const seen = new Map();
  const uniqueHeaders = headers.map((header) => {
    const count = (seen.get(header) || 0) + 1;
    seen.set(header, count);
    return count === 1 ? header : `${header} (${count})`;
  });
  const rows = records.slice(1).map((values) =>
    uniqueHeaders.map((_, index) => (values[index] ?? "").trim()),
  );
  return { columns: uniqueHeaders, rows };
}

function classifyColumn(values) {
  const filled = values.filter((value) => !isMissing(value));
  if (!filled.length) return "Empty";
  return filled.every((value) => Number.isFinite(Number(value))) ? "Numeric" : "Text";
}

function summarize() {
  const allValues = dataset.rows.flat();
  const missingCells = allValues.filter(isMissing).length;
  const duplicateCount = dataset.rows.length - new Set(dataset.rows.map((row) => JSON.stringify(row))).size;
  const columnStats = dataset.columns.map((name, columnIndex) => {
    const values = dataset.rows.map((row) => row[columnIndex]);
    const missing = values.filter(isMissing).length;
    return {
      name,
      missing,
      completeness: values.length ? Math.round(((values.length - missing) / values.length) * 100) : 0,
      type: classifyColumn(values),
    };
  });

  return { missingCells, duplicateCount, columnStats };
}

function appendTextCell(row, value, className = "") {
  const cell = document.createElement("td");
  cell.textContent = value;
  if (className) cell.className = className;
  row.append(cell);
  return cell;
}

function renderSummary(stats) {
  const totalCells = dataset.rows.length * dataset.columns.length;
  const cards = [
    ["Rows", dataset.rows.length.toLocaleString(), "entries"],
    ["Columns", dataset.columns.length.toLocaleString(), "features"],
    ["Missing values", stats.missingCells.toLocaleString(), totalCells ? `${((stats.missingCells / totalCells) * 100).toFixed(1)}% of cells` : ""],
    ["Duplicate rows", stats.duplicateCount.toLocaleString(), "exact matches"],
  ];
  elements.summaryGrid.replaceChildren();
  for (const [label, value, caption] of cards) {
    const card = document.createElement("article");
    card.className = `summary-card${label === "Missing values" ? " missing-card" : ""}`;
    const heading = document.createElement("span");
    heading.className = "summary-label";
    heading.textContent = label;
    const number = document.createElement("strong");
    number.className = "summary-value";
    number.textContent = value;
    const detail = document.createElement("span");
    detail.className = "summary-caption";
    detail.textContent = caption;
    card.append(heading, number, detail);
    elements.summaryGrid.append(card);
  }
}

function renderQuality(stats) {
  elements.qualitySummary.textContent =
    `${dataset.columns.length} columns · ${stats.missingCells.toLocaleString()} missing cells`;
  elements.qualityBody.replaceChildren();

  for (const column of stats.columnStats) {
    const row = document.createElement("tr");
    appendTextCell(row, column.name, "column-name");
    const typeCell = document.createElement("td");
    const chip = document.createElement("span");
    chip.className = "type-chip";
    chip.textContent = column.type;
    typeCell.append(chip);
    row.append(typeCell);
    appendTextCell(row, `${column.missing.toLocaleString()} (${dataset.rows.length ? ((column.missing / dataset.rows.length) * 100).toFixed(1) : "0.0"}%)`, column.missing ? "missing-value" : "");

    const completeness = document.createElement("td");
    const group = document.createElement("div");
    group.className = "completeness";
    const meter = document.createElement("span");
    meter.className = "meter";
    const fill = document.createElement("span");
    fill.style.width = `${column.completeness}%`;
    if (column.completeness < 80) fill.classList.add("low");
    meter.append(fill);
    const percentage = document.createElement("span");
    percentage.textContent = `${column.completeness}%`;
    group.append(meter, percentage);
    completeness.append(group);
    row.append(completeness);
    elements.qualityBody.append(row);
  }
}

function renderTargetOptions() {
  elements.targetSelect.replaceChildren();
  const placeholder = document.createElement("option");
  placeholder.value = "";
  placeholder.textContent = "Select a target column";
  elements.targetSelect.append(placeholder);

  for (const column of dataset.columns) {
    const option = document.createElement("option");
    option.value = column;
    option.textContent = column;
    elements.targetSelect.append(option);
  }
  if (dataset.columns.includes(selectedTarget)) {
    elements.targetSelect.value = selectedTarget;
  } else {
    selectedTarget = "";
    elements.targetSelect.value = "";
  }
}

function renderPage() {
  const pageCount = Math.max(1, Math.ceil(dataset.rows.length / pageSize));
  currentPage = Math.min(currentPage, pageCount - 1);
  const start = currentPage * pageSize;
  const pageRows = dataset.rows.slice(start, start + pageSize);
  const headerRow = document.createElement("tr");

  for (const column of dataset.columns) {
    const cell = document.createElement("th");
    cell.scope = "col";
    cell.textContent = column;
    if (column === selectedTarget) cell.classList.add("target-column");
    headerRow.append(cell);
  }
  elements.dataHead.replaceChildren(headerRow);
  elements.dataBody.replaceChildren();

  for (const values of pageRows) {
    const row = document.createElement("tr");
    values.forEach((value, index) => {
      const column = dataset.columns[index];
      const className = [
        isMissing(value) ? "empty-cell" : "",
        column === selectedTarget ? "target-column" : "",
      ].filter(Boolean).join(" ");
      appendTextCell(row, isMissing(value) ? "—" : value, className);
    });
    elements.dataBody.append(row);
  }

  const visibleEnd = Math.min(start + pageRows.length, dataset.rows.length);
  elements.pageCaption.textContent = `Showing rows ${(start + 1).toLocaleString()}–${visibleEnd.toLocaleString()} of ${dataset.rows.length.toLocaleString()}`;
  elements.pageIndicator.textContent = `Page ${currentPage + 1} of ${pageCount}`;
  elements.previousPage.disabled = currentPage === 0;
  elements.nextPage.disabled = currentPage >= pageCount - 1;
}

function renderDataset(name, csv, note = "") {
  const parsed = parseCsv(csv);
  dataset = parsed;
  currentPage = 0;
  selectedTarget = "";
  elements.datasetName.textContent = name;
  elements.workspace.hidden = false;
  elements.importNote.textContent = note;
  elements.importNote.hidden = !note;
  const stats = summarize();
  renderSummary(stats);
  renderQuality(stats);
  renderTargetOptions();
  renderPage();
  clearNotice();
  elements.workspace.scrollIntoView({ behavior: "smooth", block: "start" });
}

function updateSidebar(page) {
  elements.sidebarLinks.forEach((link) => {
    const isActive = link.dataset.sidebarPage === page;
    link.classList.toggle("active", isActive);
    if (isActive) {
      link.setAttribute("aria-current", "page");
    } else {
      link.removeAttribute("aria-current");
    }
  });
}

function enterLearningMode(type) {
  dataset = null;
  elements.workspace.hidden = true;
  elements.learningTitle.textContent = type;
  elements.homeScreen.hidden = true;
  elements.introductionScreen.hidden = true;
  elements.simulatorScreen.hidden = true;
  elements.learningScreen.hidden = false;
  updateSidebar("simulator");
  clearNotice();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function showPage(page) {
  dataset = null;
  elements.workspace.hidden = true;
  elements.fileInput.value = "";
  clearNotice();
  elements.learningScreen.hidden = true;
  elements.homeScreen.hidden = page !== "home";
  elements.introductionScreen.hidden = page !== "introduction";
  elements.simulatorScreen.hidden = page !== "simulator";
  updateSidebar(page);
  window.scrollTo({ top: 0, behavior: "smooth" });
}

async function loadSample(name) {
  if (!name) {
    showNotice("Choose one of the sample datasets first.", "error");
    return;
  }
  const response = await fetch(`/api/samples/${encodeURIComponent(name)}`);
  if (!response.ok) throw new Error("Could not load the selected sample dataset.");
  renderDataset(name, await response.text());
  showNotice(`${name} is ready to explore.`, "success");
}

async function loadSamples() {
  const response = await fetch("/api/samples");
  if (!response.ok) throw new Error("Could not load the sample dataset list.");
  const samples = await response.json();
  elements.sampleSelect.replaceChildren();
  for (const sample of samples) {
    const option = document.createElement("option");
    option.value = sample.name;
    option.textContent = `${sample.name} · ${(sample.size / 1024).toFixed(0)} KB`;
    elements.sampleSelect.append(option);
  }
  if (!samples.length) {
    const option = document.createElement("option");
    option.value = "";
    option.textContent = "No sample datasets found";
    elements.sampleSelect.append(option);
    elements.sampleLoad.disabled = true;
  }
}

elements.fileInput.addEventListener("change", async (event) => {
  const file = event.target.files?.[0];
  if (!file) return;
  if (file.size > 25 * 1024 * 1024) {
    showNotice("That file is over the 25 MB limit.", "error");
    event.target.value = "";
    return;
  }
  try {
    renderDataset(file.name, await file.text());
    showNotice(`${file.name} is ready to explore.`, "success");
  } catch (error) {
    showNotice(error.message, "error");
  }
});

elements.sampleLoad.addEventListener("click", async () => {
  elements.sampleLoad.disabled = true;
  try {
    await loadSample(elements.sampleSelect.value);
  } catch (error) {
    showNotice(error.message, "error");
  } finally {
    elements.sampleLoad.disabled = false;
  }
});

elements.providerSelect.addEventListener("change", () => {
  if (elements.providerSelect.value === "kaggle") {
    elements.datasetId.placeholder = "owner/dataset-name";
    elements.catalogHint.textContent = "Kaggle import requires KAGGLE_USERNAME and KAGGLE_KEY in the server environment.";
  } else {
    elements.datasetId.placeholder = "owner/dataset-name";
    elements.catalogHint.textContent = "Enter a full owner/dataset-name ID. Imports the first available split; up to 10,000 rows.";
  }
});

elements.catalogForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  const button = elements.catalogForm.querySelector("button");
  button.disabled = true;
  showNotice("Importing dataset… this may take a moment.", "loading");
  try {
    const response = await fetch("/api/import", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        provider: elements.providerSelect.value,
        datasetId: elements.datasetId.value.trim(),
      }),
    });
    const result = await response.json();
    if (!response.ok) throw new Error(result.error || "Dataset import failed.");
    renderDataset(result.name, result.csv, result.note || "");
    showNotice(`${result.name} is ready to explore.`, "success");
  } catch (error) {
    showNotice(error.message, "error");
  } finally {
    button.disabled = false;
  }
});

elements.targetSelect.addEventListener("change", () => {
  selectedTarget = elements.targetSelect.value;
  renderPage();
});

elements.previousPage.addEventListener("click", () => {
  if (currentPage > 0) {
    currentPage -= 1;
    renderPage();
  }
});

elements.nextPage.addEventListener("click", () => {
  if (dataset && (currentPage + 1) * pageSize < dataset.rows.length) {
    currentPage += 1;
    renderPage();
  }
});

document.querySelectorAll("[data-learning-type]").forEach((button) => {
  button.addEventListener("click", () => enterLearningMode(button.dataset.learningType));
});

document.querySelectorAll("[data-page]").forEach((button) => {
  button.addEventListener("click", () => showPage(button.dataset.page));
});

elements.backToMenu.addEventListener("click", () => showPage("simulator"));

document.querySelector("#clear-dataset").addEventListener("click", () => {
  dataset = null;
  elements.workspace.hidden = true;
  elements.fileInput.value = "";
  clearNotice();
  elements.sampleSelect.focus();
});

loadSamples().catch((error) => showNotice(error.message, "error"));
