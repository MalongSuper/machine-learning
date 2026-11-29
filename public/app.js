const pageSize = 10;
const missingMarkers = new Set(["", "na", "n/a", "null", "none", "nan", "undefined"]);

const elements = {
  homeScreen: document.querySelector("#home-screen"),
  introductionScreen: document.querySelector("#introduction-screen"),
  simulatorScreen: document.querySelector("#simulator-screen"),
  learningScreen: document.querySelector("#learning-screen"),
  learningTitle: document.querySelector("#learning-title"),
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
  conceptSearch: document.querySelector("#concept-search"),
  conceptStatus: document.querySelector("#concept-status"),
  conceptList: document.querySelector("#concept-list"),
  conceptBrowser: document.querySelector("#concept-browser"),
  conceptDetail: document.querySelector("#concept-detail"),
  conceptCategories: document.querySelector("#concept-categories"),
  customColumns: document.querySelector("#custom-columns"),
  customSamples: document.querySelector("#custom-samples"),
  customCreate: document.querySelector("#custom-create"),
  filterColumn: document.querySelector("#filter-column"),
  filterOperation: document.querySelector("#filter-operation"),
  filterValueLabel: document.querySelector("#filter-value-label"),
  filterNumberControls: document.querySelector("#filter-number-controls"),
  filterNumberValue: document.querySelector("#filter-number-value"),
  filterRangeHint: document.querySelector("#filter-range-hint"),
  filterTextValue: document.querySelector("#filter-text-value"),
  applyFilter: document.querySelector("#apply-filter"),
  clearFilter: document.querySelector("#clear-filter"),
  filterResult: document.querySelector("#filter-result"),
  chartType: document.querySelector("#chart-type"),
  chartX: document.querySelector("#chart-x"),
  chartY: document.querySelector("#chart-y"),
  renderChart: document.querySelector("#render-chart"),
  chartStatus: document.querySelector("#chart-status"),
  chartCanvas: document.querySelector("#chart-canvas"),
  chartRecommendation: document.querySelector("#chart-recommendation"),
  chartLimitEnabled: document.querySelector("#chart-limit-enabled"),
  chartSampleCount: document.querySelector("#chart-sample-count"),
  scoreColumn: document.querySelector("#score-column"),
  scoreSummaryGrid: document.querySelector("#score-summary-grid"),
  scoreEmpty: document.querySelector("#score-empty"),
};

let dataset = null;
let currentPage = 0;
let selectedTarget = "";
let selectedScoreColumn = "";
let concepts = [];
let filteredRows = null;
let activeSource = "custom";
let activeConceptCategory = "";
let selectedConcept = null;
const sourceDatasets = { custom: null, upload: null, catalog: null };
const conceptPalettes = {
  "Foundations": { background: "#f0f3ff", fill: "#e8edff", line: "#a9b9f4", ink: "#405fc8", accent: "#5877df" },
  "Statistics & Probability": { background: "#f4f6ff", fill: "#e8edff", line: "#a9b9f4", ink: "#405fc8", accent: "#5877df" },
  "Artificial Intelligence": { background: "#f5f1fc", fill: "#eee5f9", line: "#c5a9e3", ink: "#7752a0", accent: "#8e62bd" },
  "Data Analytics": { background: "#eef9f4", fill: "#e2f4ec", line: "#9bcfb9", ink: "#287858", accent: "#39a07b" },
  "Machine Learning": { background: "#fff4f6", fill: "#ffe8ed", line: "#e8a8b7", ink: "#a3455c", accent: "#d15f7c" },
  "Deep Learning": { background: "#f5f1fc", fill: "#eee5f9", line: "#c5a9e3", ink: "#7752a0", accent: "#8e62bd" },
  "Natural Language Processing": { background: "#fff7eb", fill: "#fff0d9", line: "#e8c68d", ink: "#986d27", accent: "#ce963d" },
};

function showNotice(message, kind = "success") {
  elements.notice.textContent = message;
  elements.notice.dataset.kind = kind;
  elements.notice.hidden = false;
}

function clearNotice() {
  elements.notice.hidden = true;
  elements.notice.textContent = "";
}

function svgElement(name, attributes = {}, text = "") {
  const element = document.createElementNS("http://www.w3.org/2000/svg", name);
  for (const [attribute, value] of Object.entries(attributes)) {
    element.setAttribute(attribute, value);
  }
  if (text) element.textContent = text;
  return element;
}

function drawTicTacToeBoard(svg, x, y, size, marks = []) {
  const step = size / 3;
  for (let i = 1; i < 3; i += 1) {
    svg.append(
      svgElement("line", { x1: x + i * step, y1: y, x2: x + i * step, y2: y + size, stroke: "#6d7b96", "stroke-width": 1.5 }),
      svgElement("line", { x1: x, y1: y + i * step, x2: x + size, y2: y + i * step, stroke: "#6d7b96", "stroke-width": 1.5 }),
    );
  }
  marks.forEach(({ index, mark }) => {
    const row = Math.floor(index / 3);
    const column = index % 3;
    const cx = x + column * step + step / 2;
    const cy = y + row * step + step / 2;
    const inset = step * 0.25;
    if (mark === "X") {
      svg.append(
        svgElement("line", { x1: cx - inset, y1: cy - inset, x2: cx + inset, y2: cy + inset, stroke: "#5877df", "stroke-width": 3, "stroke-linecap": "round" }),
        svgElement("line", { x1: cx + inset, y1: cy - inset, x2: cx - inset, y2: cy + inset, stroke: "#5877df", "stroke-width": 3, "stroke-linecap": "round" }),
      );
    } else {
      svg.append(svgElement("circle", { cx, cy, r: inset * 0.78, fill: "none", stroke: "#d15f7c", "stroke-width": 3 }));
    }
  });
}

function drawDiagramNode(svg, x, y, width, height, label, colors, options = {}) {
  const rect = svgElement("rect", {
    x, y, width, height, rx: options.radius || 12,
    fill: options.fill || "#fff",
    stroke: colors.line,
    "stroke-width": 2,
  });
  svg.append(rect);
  const text = svgElement("text", {
    x: x + width / 2,
    y: y + height / 2,
    fill: colors.ink,
    "text-anchor": "middle",
    "font-size": options.fontSize || 13,
    "font-family": "sans-serif",
    "font-weight": 700,
  });
  const words = label.split(/\s+/);
  const lines = [];
  let line = "";
  for (const word of words) {
    if (line && `${line} ${word}`.length > 19) {
      lines.push(line);
      line = word;
    } else {
      line = line ? `${line} ${word}` : word;
    }
  }
  if (line) lines.push(line);
  const firstLineY = y + height / 2 - ((lines.length - 1) * 8);
  lines.forEach((value, index) => {
    text.append(svgElement("tspan", { x: x + width / 2, y: firstLineY + index * 16 }, value));
  });
  svg.append(text);
}

function makeConceptIllustration(concept, colors) {
  const [first, second, third] = concept[4];
  const svg = svgElement("svg", {
    viewBox: "0 0 560 184",
    class: "concept-illustration",
    role: "img",
    "aria-label": `${concept[0]}: ${concept[4].join(", ")}`,
  });
  svg.append(svgElement("rect", { x: 0, y: 0, width: 560, height: 184, rx: 12, fill: colors.background }));

  if (concept[0].includes("AdaBoost") || concept[0].includes("Gradient Boosting")) {
    [95, 225, 355, 485].forEach((x, i) => {
      drawDiagramNode(svg, x - 52, 62, 104, 48, i === 3 ? "Weighted vote" : `Learner ${i + 1}`, colors, { fill: i === 3 ? colors.fill : "#fff", fontSize: 10 });
      if (i < 3) svg.append(svgElement("path", { d: `M${x + 52} 86h25m-8-7 8 7-8 7`, fill: "none", stroke: colors.accent, "stroke-width": 2.5 }));
    });
    svg.append(svgElement("text", { x: 280, y: 22, fill: colors.ink, "text-anchor": "middle", "font-size": 10, "font-family": "sans-serif", "font-weight": 800 }, "SEQUENTIAL WEAK LEARNERS → RESIDUAL CORRECTIONS"));
  } else if (concept[0].includes("Speech Recognition") || concept[0].includes("Text-to-Speech") || concept[0].includes("Sequence-to-Sequence") || concept[0].includes("Large Language") || concept[0] === "Hidden Markov Models") {
    const stages = concept[0].includes("Text-to-Speech") ? ["Text", "Prosody", "Features", "Audio"] : ["Input", "Encoder", "Context", "Output"];
    stages.forEach((label, i) => {
      drawDiagramNode(svg, 28 + i * 132, 66, 112, 52, label, colors, { fill: i === 1 || i === 2 ? colors.fill : "#fff", fontSize: 10 });
      if (i < 3) svg.append(svgElement("path", { d: `M${142 + i * 132} 92h16m-6-7 6 7-6 7`, fill: "none", stroke: colors.accent, "stroke-width": 2.5 }));
    });
  } else if (concept[0] === "Calculus") {
    svg.append(svgElement("path", { d: "M70 145V35m0 110h450", fill: "none", stroke: colors.ink, "stroke-width": 1.5 }));
    svg.append(svgElement("path", { d: "M95 138C150 132 210 92 270 70S420 48 500 32", fill: "none", stroke: colors.accent, "stroke-width": 3 }));
    svg.append(svgElement("line", { x1: 245, y1: 138, x2: 365, y2: 42, stroke: "#d15f7c", "stroke-width": 2 }), svgElement("circle", { cx: 305, cy: 90, r: 6, fill: "#d15f7c", stroke: "#fff", "stroke-width": 2 }));
    svg.append(svgElement("text", { x: 372, y: 38, fill: "#d15f7c", "font-size": 9, "font-family": "sans-serif", "font-weight": 800 }, "derivative = slope"));
  } else if (concept[0] === "DBSCAN" || concept[0] === "Clustering") {
    svg.append(svgElement("rect", { x: 70, y: 28, width: 420, height: 128, rx: 8, fill: "#fff", opacity: 0.7, stroke: colors.line }));
    [[155,78,"#5877df"],[350,118,"#d15f7c"],[240,138,"#39a07b"]].forEach(([cx,cy,color])=>svg.append(svgElement("circle",{cx,cy,r:46,fill:color,opacity:0.08,stroke:color,"stroke-width":1.5,"stroke-dasharray":"4 3"})));
    [[130,60],[155,95],[180,68],[325,105],[365,132],[218,123],[250,145],[430,92],[455,115]].forEach(([x,y],i)=>svg.append(svgElement("circle",{cx:x,cy:y,r:5,fill:["#5877df","#d15f7c","#39a07b"][i%3],stroke:"#fff","stroke-width":1.5})));
    svg.append(svgElement("circle",{cx:390,cy:48,r:4,fill:"#17243b"}),svgElement("text",{x:280,y:18,fill:colors.ink,"text-anchor":"middle","font-size":9,"font-family":"sans-serif","font-weight":800},"DENSE NEIGHBORHOODS  ·  CORE / BORDER / NOISE"));
  } else if (concept[0] === "Data Visualization") {
    [55, 92, 129, 166].forEach((h,i)=>{
      const x=110+i*82;
      svg.append(svgElement("rect",{x,y:145-h,width:58,height:h,rx:5,fill:i===2?colors.accent:colors.line}),svgElement("text",{x:x+29,y:162,fill:colors.ink,"text-anchor":"middle","font-size":8,"font-family":"sans-serif","font-weight":700},`Group ${i+1}`),svgElement("text",{x:x+29,y:138-h,fill:colors.ink,"text-anchor":"middle","font-size":9,"font-family":"sans-serif","font-weight":800},String(h)));
    });
    svg.append(svgElement("path",{d:"M82 145H460",stroke:colors.ink,"stroke-width":1.5}),svgElement("text",{x:280,y:18,fill:colors.ink,"text-anchor":"middle","font-size":9,"font-family":"sans-serif","font-weight":800},"SCALED BAR CHART"));
  } else if (concept[0] === "Descriptive Statistics") {
    [95, 230, 365].forEach((x,i)=>{
      const y=[75,82,92][i];
      svg.append(svgElement("rect",{x:x-55,y:y,width:110,height:42,rx:5,fill:"#fff",stroke:colors.line,"stroke-width":2}),svgElement("line",{x1:x,y1:y,x2:x,y2:y+42,stroke:colors.accent,"stroke-width":3}),svgElement("line",{x1:x-55,y1:y+21,x2:x-55-25,y2:y+21,stroke:colors.ink,"stroke-width":1}),svgElement("line",{x1:x+55,y1:y+21,x2:x+55+25,y2:y+21,stroke:colors.ink,"stroke-width":1}),svgElement("text",{x,y:148,fill:colors.ink,"text-anchor":"middle","font-size":9,"font-family":"sans-serif","font-weight":800},["Q1","MEDIAN","Q3"][i]));
    });
  } else if (concept[0] === "Early Stopping") {
    svg.append(svgElement("path",{d:"M70 145V28M70 145H520",fill:"none",stroke:colors.ink,"stroke-width":1.5}),svgElement("path",{d:"M80 135C150 100 220 62 310 46S430 34 500 30",fill:"none",stroke:"#5877df","stroke-width":3}),svgElement("path",{d:"M80 140C160 105 230 80 300 74S380 86 500 124",fill:"none",stroke:"#d15f7c","stroke-width":3,"stroke-dasharray":"6 4"}),svgElement("line",{x1:300,y1:28,x2:300,y2:145,stroke:"#39a07b","stroke-width":2,"stroke-dasharray":"4 3"}),svgElement("text",{x:306,y:22,fill:"#39a07b","font-size":9,"font-family":"sans-serif","font-weight":800},"BEST VALIDATION POINT"));
  } else if (concept[0] === "Gaussian Mixture Models") {
    ["M80 145C120 140 150 48 210 145","M80 145C160 140 190 82 250 145","M180 145C240 140 270 48 330 145","M280 145C340 140 370 82 430 145"].forEach((d,i)=>svg.append(svgElement("path",{d,fill:"none",stroke:["#5877df","#5877df","#d15f7c","#d15f7c"][i],"stroke-width":3,"stroke-dasharray":i%2?"6 4":"none"})));
    svg.append(svgElement("text",{x:280,y:18,fill:colors.ink,"text-anchor":"middle","font-size":9,"font-family":"sans-serif","font-weight":800},"WEIGHTED GAUSSIAN COMPONENTS"));
  } else if (concept[0] === "Learning Rate") {
    [[82,132,38],[170,88,28],[258,58,18],[346,76,10],[434,92,6]].forEach(([x,y,r],i)=>svg.append(svgElement("circle",{cx:x,cy:y,r,fill:i===4?"#39a07b":"#dce3f7",stroke:colors.accent,"stroke-width":1.5}),svgElement("text",{x:x,y:y+3,fill:colors.ink,"text-anchor":"middle","font-size":8,"font-family":"sans-serif","font-weight":800},i===4?"*":"step")));
  } else if (concept[0] === "Linear Regression" || concept[0] === "Regression") {
    svg.append(svgElement("path",{d:"M70 145V28M70 145H520",fill:"none",stroke:colors.ink,"stroke-width":1.5}),svgElement("path",{d:"M95 130L500 48",stroke:"#5877df","stroke-width":3}));
    [[120,118],[170,108],[220,88],[270,78],[320,70],[370,60],[420,52]].forEach(([x,y])=>svg.append(svgElement("circle",{cx:x,cy:y,r:5,fill:"#d15f7c",stroke:"#fff","stroke-width":1.5})));
    svg.append(svgElement("text",{x:280,y:18,fill:colors.ink,"text-anchor":"middle","font-size":9,"font-family":"sans-serif","font-weight":800},"ŷ = w₁x₁ + w₂x₂ + b"));
  } else if (concept[0] === "Logistic Regression") {
    svg.append(svgElement("path",{d:"M70 145V28M70 145H520",fill:"none",stroke:colors.ink,"stroke-width":1.5}),svgElement("path",{d:"M80 142C150 141 210 132 270 92C330 52 390 31 500 30",fill:"none",stroke:"#5877df","stroke-width":3}),svgElement("line",{x1:70,y1:88,x2:520,y2:88,stroke:"#d15f7c","stroke-width":1.5,"stroke-dasharray":"5 4"}),svgElement("text",{x:280,y:18,fill:colors.ink,"text-anchor":"middle","font-size":9,"font-family":"sans-serif","font-weight":800},"SIGMOID → CLASS PROBABILITY"));
  } else if (concept[0] === "Numerical Methods" || concept[0] === "Optimization") {
    [48,38,28,18].forEach((r,i)=>svg.append(svgElement("ellipse",{cx:300,cy:92,rx:170-i*28,ry:r+i*18,fill:"none",stroke:["#a9b9f4","#5877df","#d15f7c","#39a07b"][i],"stroke-width":1.5})));
    svg.append(svgElement("path",{d:"M120 125L300 92l50-40",fill:"none",stroke:"#17243b","stroke-width":2,"stroke-dasharray":"4 3"}),svgElement("circle",{cx:350,cy:52,r:6,fill:"#39a07b"}));
  } else if (concept[0] === "Outlier Detection") {
    svg.append(svgElement("rect",{x:205,y:55,width:150,height:65,rx:8,fill:"#fff",stroke:colors.line,"stroke-width":2}),svgElement("line",{x1:280,y1:55,x2:280,y2:120,stroke:colors.accent,"stroke-width":3}),svgElement("circle",{cx:280,cy:28,r:7,fill:"#d15f7c"}),svgElement("circle",{cx:280,cy:145,r:7,fill:"#d15f7c"}),svgElement("text",{x:280,y:18,fill:colors.ink,"text-anchor":"middle","font-size":9,"font-family":"sans-serif","font-weight":800},"IQR OUTLIER THRESHOLDS"));
  } else if (concept[0] === "t-SNE") {
    [[130,75],[155,58],[180,92],[360,78],[390,58],[420,92],[280,130],[300,145]].forEach(([x,y],i)=>svg.append(svgElement("circle",{cx:x,cy:y,r:6,fill:i<3?"#5877df":"#d15f7c",opacity:i===6?0.7:1,stroke:"#fff","stroke-width":1.5})));
    svg.append(svgElement("text",{x:280,y:18,fill:colors.ink,"text-anchor":"middle","font-size":9,"font-family":"sans-serif","font-weight":800},"HIGH-DIMENSIONAL NEIGHBORHOODS → 2D EMBEDDING"));
  } else   if (concept[0] === "Minimax") {
    drawTicTacToeBoard(svg, 35, 54, 72, [{ index: 0, mark: "X" }, { index: 4, mark: "O" }, { index: 8, mark: "X" }]);
    svg.append(svgElement("text", { x: 71, y: 145, fill: colors.ink, "text-anchor": "middle", "font-size": 9, "font-family": "sans-serif", "font-weight": 800 }, "CURRENT"));

    const boards = [
      { x: 205, marks: [{ index: 2, mark: "X" }, { index: 0, mark: "X" }, { index: 4, mark: "O" }], score: "+10" },
      { x: 330, marks: [{ index: 1, mark: "X" }, { index: 4, mark: "O" }, { index: 8, mark: "X" }], score: "0" },
      { x: 455, marks: [{ index: 6, mark: "X" }, { index: 4, mark: "O" }, { index: 8, mark: "X" }], score: "-10" },
    ];
    boards.forEach((board) => {
      drawTicTacToeBoard(svg, board.x, 54, 72, board.marks);
      svg.append(svgElement("text", { x: board.x + 36, y: 145, fill: board.score === "+10" ? "#16866a" : board.score === "-10" ? "#d15f7c" : colors.ink, "text-anchor": "middle", "font-size": 9, "font-family": "sans-serif", "font-weight": 800 }, board.score));
      svg.append(svgElement("path", { d: `M107 90H${board.x - 8}`, stroke: colors.line, "stroke-width": 1.5, "stroke-dasharray": "4 3" }));
    });
    svg.append(
      svgElement("text", { x: 280, y: 22, fill: colors.ink, "text-anchor": "middle", "font-size": 10, "font-family": "sans-serif", "font-weight": 800 }, "MINIMAX: MAXIMIZE X  ·  MINIMIZE O"),
      svgElement("text", { x: 205, y: 166, fill: "#16866a", "text-anchor": "middle", "font-size": 8, "font-family": "sans-serif", "font-weight": 800 }, "WIN"),
      svgElement("text", { x: 330, y: 166, fill: colors.ink, "text-anchor": "middle", "font-size": 8, "font-family": "sans-serif", "font-weight": 800 }, "DRAW"),
      svgElement("text", { x: 455, y: 166, fill: "#d15f7c", "text-anchor": "middle", "font-size": 8, "font-family": "sans-serif", "font-weight": 800 }, "LOSS"),
    );
  } else if (concept[0] === "Alpha-Beta Pruning") {
    drawTicTacToeBoard(svg, 28, 52, 66, [{ index: 0, mark: "X" }, { index: 4, mark: "O" }]);
    svg.append(svgElement("text", { x: 61, y: 137, fill: colors.ink, "text-anchor": "middle", "font-size": 9, "font-family": "sans-serif", "font-weight": 800 }, "ROOT"));

    const explored = [
      { x: 160, marks: [{ index: 2, mark: "X" }, { index: 0, mark: "X" }, { index: 4, mark: "O" }], label: "α = 10", pruned: false },
      { x: 285, marks: [{ index: 1, mark: "O" }, { index: 4, mark: "O" }, { index: 0, mark: "X" }], label: "β = 4", pruned: false },
      { x: 410, marks: [{ index: 8, mark: "X" }], label: "PRUNE", pruned: true },
    ];
    explored.forEach((board) => {
      drawTicTacToeBoard(svg, board.x, 52, 66, board.marks);
      if (board.pruned) svg.append(svgElement("rect", { x: board.x - 4, y: 48, width: 74, height: 74, rx: 8, fill: "#d15f7c", opacity: 0.12, stroke: "#d15f7c", "stroke-width": 2, "stroke-dasharray": "5 4" }));
      svg.append(
        svgElement("text", { x: board.x + 33, y: 137, fill: board.pruned ? "#d15f7c" : colors.ink, "text-anchor": "middle", "font-size": 9, "font-family": "sans-serif", "font-weight": 800 }, board.label),
        svgElement("path", { d: `M${board.x - 42} 85H${board.x - 8}`, stroke: board.pruned ? "#d15f7c" : colors.line, "stroke-width": 1.5, "stroke-dasharray": "4 3" }),
      );
    });
    svg.append(
      svgElement("text", { x: 280, y: 22, fill: colors.ink, "text-anchor": "middle", "font-size": 10, "font-family": "sans-serif", "font-weight": 800 }, "ALPHA-BETA: CUT BRANCHES WHEN α ≥ β"),
      svgElement("text", { x: 280, y: 166, fill: "#d15f7c", "text-anchor": "middle", "font-size": 8, "font-family": "sans-serif", "font-weight": 800 }, "SHADED BOARD IS SKIPPED"),
    );
  } else if (concept[0] === "Adversarial Search") {
    drawTicTacToeBoard(svg, 35, 52, 68, [{ index: 0, mark: "X" }, { index: 4, mark: "O" }]);
    drawTicTacToeBoard(svg, 200, 52, 68, [{ index: 2, mark: "X" }, { index: 4, mark: "O" }, { index: 0, mark: "X" }]);
    drawTicTacToeBoard(svg, 365, 52, 68, [{ index: 1, mark: "X" }, { index: 4, mark: "O" }, { index: 7, mark: "X" }]);
    svg.append(
      svgElement("path", { d: "M103 86H192M268 86h89", fill: "none", stroke: colors.accent, "stroke-width": 2.5, "stroke-dasharray": "4 3" }),
      svgElement("text", { x: 69, y: 145, fill: colors.ink, "text-anchor": "middle", "font-size": 9, "font-family": "sans-serif", "font-weight": 800 }, "YOUR TURN"),
      svgElement("text", { x: 234, y: 145, fill: "#5877df", "text-anchor": "middle", "font-size": 9, "font-family": "sans-serif", "font-weight": 800 }, "OPPONENT"),
      svgElement("text", { x: 399, y: 145, fill: "#16866a", "text-anchor": "middle", "font-size": 9, "font-family": "sans-serif", "font-weight": 800 }, "BEST OUTCOME"),
      svgElement("text", { x: 280, y: 22, fill: colors.ink, "text-anchor": "middle", "font-size": 10, "font-family": "sans-serif", "font-weight": 800 }, "TIC-TAC-TOE GAME SEARCH"),
    );
  } else if (concept[0] === "Mean, Median, and Mode") {
    const plot = { left: 58, right: 518, top: 31, bottom: 141 };
    const histogram = [
      [63, 18], [82, 29], [101, 42], [120, 58], [139, 72],
      [158, 83], [177, 88], [196, 78], [215, 67], [234, 54],
      [253, 44], [272, 37], [291, 30], [310, 24], [329, 19],
      [348, 15], [367, 12], [386, 10], [405, 8],
    ];
    svg.append(
      svgElement("path", { d: `M${plot.left} ${plot.top}V${plot.bottom}H${plot.right}`, fill: "none", stroke: colors.ink, "stroke-width": 1.5 }),
      svgElement("text", { x: 24, y: 18, fill: colors.ink, "font-size": 10, "font-family": "sans-serif", "font-weight": 700 }, "RIGHT-SKEWED DATA"),
    );
    histogram.forEach(([x, height]) => {
      svg.append(svgElement("rect", {
        x: x - 8, y: plot.bottom - height, width: 16, height,
        fill: "#b8c5f7", stroke: "#f7f9ff", "stroke-width": 1,
      }));
    });
    const density = "M58 141C78 140 94 127 112 100C133 68 153 49 174 42C196 34 218 49 238 70C260 94 282 119 306 132C334 145 378 141 518 141";
    svg.append(svgElement("path", { d: density, fill: "none", stroke: colors.accent, "stroke-width": 3, "stroke-linecap": "round" }));

    const markers = [
      { x: 174, y: 42, color: "#e05d78", label: "MODE", sub: "peak", dy: -10 },
      { x: 229, y: 74, color: "#7c57c5", label: "MEDIAN", sub: "50%", dy: 3 },
      { x: 293, y: 111, color: "#16866a", label: "MEAN", sub: "balance", dy: 16 },
    ];
    markers.forEach((marker) => {
      svg.append(
        svgElement("path", { d: `M${marker.x} ${plot.top}V${plot.bottom}`, fill: "none", stroke: marker.color, "stroke-width": 1.5, "stroke-dasharray": "5 4" }),
        svgElement("line", { x1: marker.x, y1: marker.dy < 0 ? 31 : marker.y, x2: marker.x, y2: marker.y + 7, stroke: marker.color, "stroke-width": 1 }),
        svgElement("rect", { x: marker.x - 34, y: marker.dy < 0 ? 17 : marker.y - 20, width: 68, height: 22, rx: 7, fill: "#fff", stroke: marker.color, "stroke-width": 1 }),
        svgElement("text", { x: marker.x, y: marker.dy < 0 ? 31 : marker.y - 6, fill: marker.color, "text-anchor": "middle", "font-size": 9, "font-family": "sans-serif", "font-weight": 800 }, `${marker.label} · ${marker.sub}`),
      );
    });
  } else if (concept[0] === "Variance and Standard Deviation") {
    const plot = { left: 70, right: 520, mean: 295, top: 30, bottom: 145 };
    svg.append(
      svgElement("rect", { x: plot.mean - 90, y: plot.top, width: 180, height: plot.bottom - plot.top, rx: 8, fill: "#dce5ff", opacity: ".72" }),
      svgElement("rect", { x: plot.mean - 150, y: plot.top, width: 300, height: plot.bottom - plot.top, rx: 8, fill: "#edf1ff", opacity: ".75" }),
      svgElement("rect", { x: plot.left, y: plot.top, width: plot.right - plot.left, height: plot.bottom - plot.top, rx: 8, fill: "#f7f8fd", opacity: ".55", stroke: "#ccd5ed" }),
      svgElement("path", { d: `M${plot.left} ${plot.bottom}H${plot.right}`, stroke: colors.ink, "stroke-width": 1.5 }),
      svgElement("path", { d: `M${plot.mean} ${plot.top}V${plot.bottom}`, stroke: "#405fc8", "stroke-width": 2.5 }),
      svgElement("text", { x: plot.mean + 7, y: plot.top - 8, fill: "#405fc8", "font-size": 11, "font-family": "sans-serif", "font-weight": 800 }, "μ mean"),
    );
    [
      [145, 58], [206, 125], [233, 84], [267, 111], [295, 49],
      [319, 132], [348, 69], [379, 119], [421, 91], [468, 137],
    ].forEach(([x, y]) => {
      svg.append(
        svgElement("line", { x1: x, y1: y, x2: plot.mean, y2: plot.bottom - 36, stroke: "#9aabc9", "stroke-width": 1.5, "stroke-dasharray": "3 3" }),
        svgElement("circle", { cx: x, cy: y, r: 5, fill: colors.accent, stroke: "#fff", "stroke-width": 2 }),
      );
    });
    [
      [205, "±1σ", "#5877df"], [145, "±2σ", "#7c91d8"], [70, "±3σ", "#9ba8c7"],
    ].forEach(([x, label, color]) => {
      svg.append(svgElement("text", { x: x, y: 166, fill: color, "font-size": 9, "font-family": "sans-serif", "font-weight": 800 }, label));
    });
    svg.append(
      svgElement("text", { x: 452, y: 166, fill: colors.ink, "text-anchor": "end", "font-size": 9, "font-family": "sans-serif", "font-weight": 700 }, "68%  ·  95%  ·  99.7%"),
      svgElement("text", { x: plot.left, y: 18, fill: colors.ink, "font-size": 10, "font-family": "sans-serif", "font-weight": 700 }, "VARIANCE σ²  |  STANDARD DEVIATION σ"),
    );
  } else if (concept[0] === "Distributions (Skewness & Kurtosis)") {
    const left = { x: 24, y: 31, w: 248, h: 118 };
    const right = { x: 288, y: 31, w: 248, h: 118 };
    svg.append(
      svgElement("path", { d: `M24 ${left.y + left.h}H272M288 ${right.y + right.h}H536`, stroke: colors.ink, "stroke-width": 1.2 }),
      svgElement("text", { x: 24, y: 18, fill: colors.ink, "font-size": 10, "font-family": "sans-serif", "font-weight": 800 }, "SKEWNESS"),
      svgElement("text", { x: 288, y: 18, fill: colors.ink, "font-size": 10, "font-family": "sans-serif", "font-weight": 800 }, "KURTOSIS"),
    );
    const skewCurves = [
      ["left", "#e05d78", "M35 149C72 147 94 126 112 77C124 43 141 37 161 149"],
      ["normal", "#5877df", "M35 149C68 147 98 126 148 65C198 126 228 147 261 149"],
      ["right", "#16866a", "M35 149C55 149 72 146 84 143C102 137 120 43 136 149C178 148 218 149 261 149"],
    ];
    skewCurves.forEach(([name, color, d]) => svg.append(svgElement("path", { d, fill: "none", stroke: color, "stroke-width": 2.3, "stroke-linecap": "round" })));
    svg.append(
      svgElement("text", { x: 35, y: 165, fill: "#e05d78", "font-size": 8, "font-family": "sans-serif", "font-weight": 700 }, "Negative ←"),
      svgElement("text", { x: 126, y: 165, fill: "#5877df", "text-anchor": "middle", "font-size": 8, "font-family": "sans-serif", "font-weight": 700 }, "Normal"),
      svgElement("text", { x: 260, y: 165, fill: "#16866a", "text-anchor": "end", "font-size": 8, "font-family": "sans-serif", "font-weight": 700 }, "→ Positive"),
      svgElement("path", { d: "M412 149C430 149 440 128 412 56C384 128 394 149 412 149", fill: "#8e62bd", opacity: ".18", stroke: "#8e62bd", "stroke-width": 2 }),
      svgElement("path", { d: "M412 149C440 149 468 137 412 75C356 137 384 149 412 149", fill: "#5877df", opacity: ".14", stroke: "#5877df", "stroke-width": 2 }),
      svgElement("path", { d: "M412 149C358 149 304 145 412 111C520 145 466 149 412 149", fill: "#39a07b", opacity: ".12", stroke: "#39a07b", "stroke-width": 2 }),
      svgElement("text", { x: 292, y: 52, fill: "#8e62bd", "font-size": 8, "font-family": "sans-serif", "font-weight": 700 }, "LEPTO · heavy tails"),
      svgElement("text", { x: 292, y: 66, fill: "#5877df", "font-size": 8, "font-family": "sans-serif", "font-weight": 700 }, "MESO · normal"),
      svgElement("text", { x: 292, y: 80, fill: "#39a07b", "font-size": 8, "font-family": "sans-serif", "font-weight": 700 }, "PLATY · thin tails"),
    );
  } else if (concept[0] === "ANOVA Test") {
    const grandMeanY = 101;
    const groups = [
      { x: 118, mean: 74, color: "#5877df", points: [65, 82, 91, 58, 77, 87] },
      { x: 280, mean: 126, color: "#d15f7c", points: [117, 139, 128, 144, 120, 132] },
      { x: 442, mean: 96, color: "#39a07b", points: [88, 103, 115, 79, 99, 108] },
    ];
    svg.append(
      svgElement("path", { d: `M54 ${grandMeanY}H506`, stroke: "#405fc8", "stroke-width": 2, "stroke-dasharray": "7 5" }),
      svgElement("text", { x: 506, y: grandMeanY - 7, fill: "#405fc8", "text-anchor": "end", "font-size": 9, "font-family": "sans-serif", "font-weight": 800 }, "GRAND MEAN"),
      svgElement("rect", { x: 22, y: 17, width: 118, height: 27, rx: 8, fill: "#fff", stroke: "#bac6f1", "stroke-width": 1 }),
      svgElement("text", { x: 81, y: 35, fill: "#405fc8", "text-anchor": "middle", "font-size": 10, "font-family": "sans-serif", "font-weight": 800 }, "F = 18.42  ·  p < .001"),
    );
    groups.forEach((group, index) => {
      svg.append(
        svgElement("rect", { x: group.x - 33, y: 70, width: 66, height: 78, rx: 9, fill: "#fff", opacity: ".72", stroke: "#cfd6e5", "stroke-width": 1 }),
        svgElement("rect", { x: group.x - 33, y: Math.min(group.mean - 16, 132), width: 66, height: 32, rx: 5, fill: `${group.color}22`, stroke: group.color, "stroke-width": 2 }),
        svgElement("path", { d: `M${group.x - 33} ${group.mean}H${group.x + 33}`, stroke: group.color, "stroke-width": 3 }),
        svgElement("path", { d: `M${group.x} ${grandMeanY}V${group.mean}`, stroke: group.color, "stroke-width": 1.5, "stroke-dasharray": "4 4" }),
        svgElement("text", { x: group.x, y: 164, fill: colors.ink, "text-anchor": "middle", "font-size": 10, "font-family": "sans-serif", "font-weight": 800 }, `Group ${["A", "B", "C"][index]}`),
      );
      group.points.forEach((y, pointIndex) => {
        const offset = [-22, 19, -8, 25, 7, -16][pointIndex];
        svg.append(svgElement("circle", { cx: group.x + offset, cy: y, r: 4, fill: group.color, opacity: ".9", stroke: "#fff", "stroke-width": 1 }));
      });
    });
    svg.append(
      svgElement("text", { x: 54, y: 58, fill: "#405fc8", "font-size": 8, "font-family": "sans-serif", "font-weight": 800 }, "BETWEEN-GROUP"),
      svgElement("text", { x: 280, y: 58, fill: "#69768c", "text-anchor": "middle", "font-size": 8, "font-family": "sans-serif", "font-weight": 700 }, "WITHIN-GROUP SPREAD"),
    );
  } else if (concept[0] === "Testing Set") {
    const stages = [
      { x: 35, title: "TRAINING", sub: "Fit parameters", fill: "#e8edff", line: "#5877df" },
      { x: 208, title: "VALIDATION", sub: "Tune choices", fill: "#fff0d9", line: "#ce963d" },
      { x: 381, title: "TESTING", sub: "Evaluate once", fill: "#e2f4ec", line: "#39a07b" },
    ];
    stages.forEach((stage, index) => {
      drawDiagramNode(svg, stage.x, 54, 145, 70, `${stage.title}\n${stage.sub}`, { ...colors, fill: stage.fill, line: stage.line }, { fontSize: 11 });
      if (index < stages.length - 1) {
        svg.append(svgElement("path", { d: `M${stage.x + 147} 89h25m-8-7 8 7-8 7`, fill: "none", stroke: colors.accent, "stroke-width": 2.5, "stroke-linecap": "round", "stroke-linejoin": "round" }));
      }
    });
    svg.append(
      svgElement("path", { d: "M182 144h196", stroke: "#d15f7c", "stroke-width": 2, "stroke-dasharray": "5 4" }),
      svgElement("text", { x: 280, y: 166, fill: "#a3455c", "text-anchor": "middle", "font-size": 9, "font-family": "sans-serif", "font-weight": 800 }, "TEST SET REMAINS UNTOUCHED UNTIL FINAL REPORT"),
      svgElement("text", { x: 280, y: 29, fill: colors.ink, "text-anchor": "middle", "font-size": 11, "font-family": "sans-serif", "font-weight": 800 }, "TRAIN → VALIDATE → TEST"),
    );
  } else if (concept[3] === "loss") {
    const plot = { left: 87, right: 510, top: 31, bottom: 139, maxLoss: 12 };
    const samples = [1, 2, 3];
    const loss = (theta) => samples.reduce((sum, x) => sum + (theta * x - x) ** 2, 0) / samples.length;
    const toX = (theta) => plot.left + ((theta + 0.5) / 3) * (plot.right - plot.left);
    const toY = (value) => plot.bottom - (value / plot.maxLoss) * (plot.bottom - plot.top);

    [0, 3, 6, 9, 12].forEach((value) => {
      const y = toY(value);
      svg.append(
        svgElement("path", { d: `M${plot.left} ${y}H${plot.right}`, stroke: value === 0 ? colors.ink : "#dfe5ee", "stroke-width": value === 0 ? 1.8 : 1 }),
        svgElement("text", { x: plot.left - 9, y: y + 3, fill: colors.ink, "text-anchor": "end", "font-size": 9, "font-family": "sans-serif" }, String(value)),
      );
    });

    svg.append(
      svgElement("path", { d: `M${plot.left} ${plot.top}V${plot.bottom}H${plot.right}`, fill: "none", stroke: colors.ink, "stroke-width": 1.8 }),
      svgElement("text", { x: plot.left, y: 18, fill: colors.ink, "font-size": 10, "font-family": "sans-serif", "font-weight": 700 }, "Mean squared error"),
      svgElement("text", { x: plot.right, y: 18, fill: colors.ink, "text-anchor": "end", "font-size": 10, "font-family": "sans-serif", "font-weight": 700 }, "MSE(θ) = 14/3(θ − 1)²"),
      svgElement("text", { x: (plot.left + plot.right) / 2, y: 179, fill: colors.ink, "text-anchor": "middle", "font-size": 10, "font-family": "sans-serif", "font-weight": 700 }, "Model parameter θ"),
    );

    for (let step = 0; step <= 6; step += 1) {
      const theta = -0.5 + step * 0.5;
      const x = toX(theta);
      svg.append(
        svgElement("path", { d: `M${x} ${plot.bottom}v4`, stroke: colors.ink, "stroke-width": 1 }),
        svgElement("text", { x, y: 155, fill: colors.ink, "text-anchor": "middle", "font-size": 9, "font-family": "sans-serif" }, theta.toFixed(1)),
      );
    }

    const curve = Array.from({ length: 81 }, (_, index) => {
      const theta = -0.5 + (3 * index) / 80;
      return `${index ? "L" : "M"}${toX(theta).toFixed(2)} ${toY(loss(theta)).toFixed(2)}`;
    }).join(" ");
    const minimumX = toX(1);
    svg.append(
      svgElement("path", { d: curve, fill: "none", stroke: colors.accent, "stroke-width": 3, "stroke-linecap": "round", "stroke-linejoin": "round" }),
      svgElement("path", { d: `M${minimumX} ${plot.top + 13}V${plot.bottom}`, stroke: "#10B981", "stroke-width": 1.5, "stroke-dasharray": "4 4" }),
      svgElement("circle", { cx: minimumX, cy: toY(0), r: 5, fill: "#10B981", stroke: "#fff", "stroke-width": 2 }),
      svgElement("text", { x: minimumX + 8, y: plot.top + 11, fill: "#047857", "font-size": 10, "font-family": "sans-serif", "font-weight": 700 }, "minimum loss"),
    );
  } else if (concept[3] === "plot") {
    const title = concept[0];
    if (title === "Kernel Functions (Soft Margin and RBF)") {
      svg.append(
        svgElement("rect",{x:70,y:28,width:420,height:128,rx:8,fill:"#fff",opacity:0.7,stroke:colors.line}),
        svgElement("ellipse",{cx:280,cy:92,rx:126,ry:58,fill:"none",stroke:"#5877df","stroke-width":2.5,"stroke-dasharray":"6 4"}),
      );
      [[155,72,"#5877df"],[185,112,"#5877df"],[230,55,"#5877df"],[375,72,"#d15f7c"],[405,112,"#d15f7c"],[355,125,"#d15f7c"]].forEach(([x,y,color])=>svg.append(svgElement("circle",{cx:x,cy:y,r:7,fill:color,stroke:"#fff","stroke-width":2})));
      svg.append(
        svgElement("circle",{cx:310,cy:55,r:9,fill:"none",stroke:"#17243b","stroke-width":2}),
        svgElement("circle",{cx:310,cy:129,r:9,fill:"none",stroke:"#17243b","stroke-width":2}),
        svgElement("text",{x:280,y:18,fill:colors.ink,"text-anchor":"middle","font-size":9,"font-family":"sans-serif","font-weight":800},"RBF SIMILARITY + SOFT-MARGIN VIOLATIONS"),
        svgElement("text",{x:280,y:174,fill:colors.ink,"text-anchor":"middle","font-size":8,"font-family":"sans-serif","font-weight":800},"C trade-off"),
      );
    } else if (title === "ROC-AUC Curve") {
      svg.append(
        svgElement("path", { d: "M72 28V145H520", fill: "none", stroke: colors.ink, "stroke-width": 1.5 }),
        svgElement("path", { d: "M72 145L520 28", fill: "none", stroke: "#9da8ba", "stroke-width": 1.5, "stroke-dasharray": "5 5" }),
        svgElement("path", { d: "M72 145C125 143 160 128 194 108C240 82 276 45 334 35C394 28 462 28 520 28L520 145Z", fill: "#5877df", opacity: ".16" }),
        svgElement("path", { d: "M72 145C125 143 160 128 194 108C240 82 276 45 334 35C394 28 462 28 520 28", fill: "none", stroke: "#5877df", "stroke-width": 3 }),
        svgElement("text", { x: 296, y: 22, fill: colors.ink, "text-anchor": "middle", "font-size": 10, "font-family": "sans-serif", "font-weight": 800 }, "AUC = 0.92"),
        svgElement("text", { x: 296, y: 176, fill: colors.ink, "text-anchor": "middle", "font-size": 9, "font-family": "sans-serif", "font-weight": 700 }, "False Positive Rate"),
        svgElement("text", { x: 18, y: 88, fill: colors.ink, "text-anchor": "middle", "font-size": 9, "font-family": "sans-serif", "font-weight": 700, transform: "rotate(-90 18 88)" }, "True Positive Rate"),
      );
    } else if (title === "K-Means") {
      svg.append(svgElement("rect", { x: 66, y: 28, width: 430, height: 126, rx: 8, fill: "#fff", opacity: ".7", stroke: colors.line }));
      [[190, 82, "#5877df"], [348, 105, "#d15f7c"], [255, 133, "#39a07b"]].forEach(([cx, cy, color]) => {
        svg.append(
          svgElement("circle", { cx, cy, r: 54, fill: color, opacity: ".07", stroke: color, "stroke-width": 1.5, "stroke-dasharray": "4 3" }),
          svgElement("path", { d: `M${cx - 8} ${cy - 8}l16 16m0-16-16 16`, stroke: color, "stroke-width": 3 }),
        );
      });
      [[128,70],[170,48],[218,111],[150,125],[302,72],[368,70],[398,125],[332,145],[232,61],[270,118],[250,145],[430,92]].forEach(([x,y],i)=>svg.append(svgElement("circle",{cx:x,cy:y,r:5,fill:["#5877df","#d15f7c","#39a07b"][i%3],stroke:"#fff","stroke-width":1.5})));
      svg.append(svgElement("text",{x:280,y:18,fill:colors.ink,"text-anchor":"middle","font-size":9,"font-family":"sans-serif","font-weight":800},"CENTROIDS ×  ·  CLUSTER BOUNDARIES"));
    } else if (title === "K-Nearest Neighbors (KNN)") {
      svg.append(svgElement("rect",{x:70,y:28,width:420,height:128,rx:8,fill:"#fff",opacity:0.7,stroke:colors.line}));
      const neighbors=[[140,72],[185,121],[235,67],[402,113],[445,62]];
      svg.append(svgElement("circle",{cx:290,cy:92,r:72,fill:"none",stroke:"#d15f7c","stroke-width":1.5,"stroke-dasharray":"5 4"}));
      neighbors.forEach(([x,y],i)=>{svg.append(svgElement("line",{x1:290,y1:92,x2:x,y2:y,stroke:i<3?"#5877df":"#d15f7c","stroke-width":1.5,"stroke-dasharray":"3 3"}),svgElement("circle",{cx:x,cy:y,r:6,fill:i<3?"#5877df":"#d15f7c",stroke:"#fff","stroke-width":2}))});
      svg.append(svgElement("circle",{cx:290,cy:92,r:9,fill:"#17243b",stroke:"#fff","stroke-width":3}),svgElement("text",{x:290,y:174,fill:colors.ink,"text-anchor":"middle","font-size":9,"font-family":"sans-serif","font-weight":800},"TEST POINT + dashed radius + k nearest neighbors"));
    } else if (title === "Support Vector Machines (SVM)") {
      svg.append(svgElement("rect",{x:70,y:28,width:420,height:128,rx:8,fill:"#fff",opacity:0.7,stroke:colors.line}));
      [[120,55],[150,88],[130,124],[188,68],[205,112],[405,52],[435,82],[390,128],[455,118],[355,70]].forEach(([x,y],i)=>svg.append(svgElement("circle",{cx:x,cy:y,r:6,fill:i<5?"#5877df":"#d15f7c",stroke:"#fff","stroke-width":1.5})));
      svg.append(svgElement("path",{d:"M105 145L445 35",stroke:"#405fc8","stroke-width":3}),svgElement("path",{d:"M105 125L445 15M105 165L445 55",fill:"none",stroke:"#405fc8","stroke-width":1.5,"stroke-dasharray":"6 5"}),svgElement("circle",{cx:188,cy:68,r:10,fill:"none",stroke:"#17243b","stroke-width":2}),svgElement("circle",{cx:355,cy:70,r:10,fill:"none",stroke:"#17243b","stroke-width":2}),svgElement("text",{x:280,y:18,fill:colors.ink,"text-anchor":"middle","font-size":9,"font-family":"sans-serif","font-weight":800},"MAXIMUM-MARGIN HYPERPLANE"));
    } else if (title.includes("PCA") || title.includes("Principal")) {
      svg.append(svgElement("rect",{x:70,y:28,width:420,height:128,rx:8,fill:"#fff",opacity:0.7,stroke:colors.line}));
      [[145,65],[170,74],[195,88],[220,104],[240,118],[270,124],[310,132],[350,137],[390,142],[430,146],[470,148]].forEach(([x,y],i)=>svg.append(svgElement("circle",{cx:x,cy:y,r:5,fill:"#5877df",opacity:0.55+i*0.03})));
      svg.append(svgElement("path",{d:"M105 45L450 152",stroke:"#d15f7c","stroke-width":3,"stroke-linecap":"round"}),svgElement("path",{d:"m442 151 9 2-5 8",fill:"none",stroke:"#d15f7c","stroke-width":3}),svgElement("text",{x:280,y:18,fill:colors.ink,"text-anchor":"middle","font-size":9,"font-family":"sans-serif","font-weight":800},"PC1: maximum variance · PC2: orthogonal"));
    } else if (title.includes("Gradient") || title.includes("Descent")) {
      svg.append(svgElement("path",{d:"M82 145C125 40 170 160 230 74C290 0 330 130 390 78C430 43 478 92 520 30",fill:"none",stroke:"#5877df","stroke-width":3}));
      [[82,145],[170,160],[230,74],[330,130],[390,78],[478,92],[520,30]].forEach(([x,y],i)=>svg.append(svgElement("circle",{cx:x,cy:y,r:i===4?7:4,fill:i===4?"#39a07b":"#d15f7c",stroke:"#fff","stroke-width":2})));
      svg.append(svgElement("path",{d:"M478 92l-88-14",stroke:"#39a07b","stroke-width":2,"stroke-dasharray":"4 3"}),svgElement("text",{x:280,y:18,fill:colors.ink,"text-anchor":"middle","font-size":9,"font-family":"sans-serif","font-weight":800},"LOSS LANDSCAPE · GRADIENT STEPS"));
    } else if (title === "Activation Functions") {
      svg.append(svgElement("path",{d:"M70 145V28M70 145H520",fill:"none",stroke:colors.ink,"stroke-width":1.5}));
      svg.append(svgElement("path",{d:"M80 145H180V75H500",fill:"none",stroke:"#5877df","stroke-width":3}),svgElement("path",{d:"M80 145C150 145 190 130 245 92S380 35 500 30",fill:"none",stroke:"#d15f7c","stroke-width":2,"stroke-dasharray":"5 4"}),svgElement("text",{x:280,y:18,fill:colors.ink,"text-anchor":"middle","font-size":9,"font-family":"sans-serif","font-weight":800},"RELU / SIGMOID / TANH"));
    } else if (title.includes("Underfitting") || title.includes("Overfitting")) {
      svg.append(svgElement("path",{d:"M70 145H520",stroke:colors.ink,"stroke-width":1.5}),svgElement("path",{d:"M90 125C180 118 260 108 330 98S450 82 500 75",fill:"none",stroke:"#5877df","stroke-width":3}),svgElement("path",{d:"M90 138C170 75 260 55 320 75S430 112 500 140",fill:"none",stroke:"#d15f7c","stroke-width":3,"stroke-dasharray":"6 4"}),svgElement("text",{x:280,y:18,fill:colors.ink,"text-anchor":"middle","font-size":9,"font-family":"sans-serif","font-weight":800},"TRAIN + VALIDATION CURVES"));
    } else {
      svg.append(
        svgElement("path", { d: "M82 28v112h400M100 121c63-12 75-23 119-35s76-20 114-29 74-11 124-25", fill: "none", stroke: colors.line, "stroke-width": 3, "stroke-linecap": "round" }),
        svgElement("path", { d: "m448 31 9 2-4 9", fill: "none", stroke: colors.line, "stroke-width": 3, "stroke-linecap": "round", "stroke-linejoin": "round" }),
      );
      [[140, 111, first], [242, 81, second], [354, 53, third]].forEach(([x, y, label]) => {
        svg.append(svgElement("circle", { cx: x, cy: y, r: 8, fill: colors.accent, stroke: "#fff", "stroke-width": 3 }));
        svg.append(svgElement("text", { x, y: 161, fill: colors.ink, "text-anchor": "middle", "font-size": 11, "font-family": "sans-serif", "font-weight": 700 }, label));
      });
    }
  } else if (concept[3] === "network") {
    const title = concept[0];
    if (title === "Bootstrapping (Bagging)") {
      [55, 230, 405].forEach((x, i) => {
        drawDiagramNode(svg, x - 55, 46, 110, 42, `Bootstrap ${i + 1}`, colors, { fill: i === 1 ? colors.fill : "#fff", fontSize: 9 });
        drawDiagramNode(svg, x - 55, 118, 110, 42, `Learner ${i + 1}`, colors, { fontSize: 9 });
        svg.append(svgElement("path", { d: `M${x} 88v28m-7-8 7 8 7-8`, fill: "none", stroke: colors.accent, "stroke-width": 2.5 }));
      });
      svg.append(svgElement("path", { d: "M55 160c75 12 375 12 350 0", fill: "none", stroke: colors.line, "stroke-width": 1.5, "stroke-dasharray": "4 3" }));
      drawDiagramNode(svg, 205, 156, 150, 42, "Aggregate vote", colors, { fill: "#fff", fontSize: 10 });
      svg.append(svgElement("text", { x: 280, y: 22, fill: colors.ink, "text-anchor": "middle", "font-size": 9, "font-family": "sans-serif", "font-weight": 800 }, "SAMPLE WITH REPLACEMENT → TRAIN INDEPENDENTLY"));
    } else if (title === "Independent Component Analysis (ICA)") {
      [["MIXED A", "#5877df"], ["MIXED B", "#d15f7c"]].forEach(([label, color], i) => {
        svg.append(svgElement("path", { d: i === 0 ? "M35 72c35-30 70 30 105 0s70 30 105 0" : "M35 116c35-18 70 18 105 0s70 18 105 0", fill: "none", stroke: color, "stroke-width": 3 }));
        svg.append(svgElement("text", { x: 140, y: i === 0 ? 42 : 145, fill: colors.ink, "text-anchor": "middle", "font-size": 8, "font-family": "sans-serif", "font-weight": 800 }, label));
      });
      svg.append(svgElement("path", { d: "M260 94h60m-10-8 10 8-10 8", fill: "none", stroke: colors.accent, "stroke-width": 3 }));
      [ "#5877df", "#d15f7c"].forEach((color, i) => {
        const y = i === 0 ? 72 : 116;
        svg.append(svgElement("path", { d: i === 0 ? "M340 72c25-28 50 28 75 0s50-28 75 0" : "M340 116c25 0 50 0 75 0s50 0 75 0", fill: "none", stroke: color, "stroke-width": 3 }));
      });
      svg.append(svgElement("text", { x: 280, y: 22, fill: colors.ink, "text-anchor": "middle", "font-size": 9, "font-family": "sans-serif", "font-weight": 800 }, "MIXED OBSERVATIONS → STATISTICALLY INDEPENDENT SOURCES"));
    } else if (title === "Networking") {
      drawDiagramNode(svg, 25, 72, 110, 52, "CLIENT", colors, { fontSize: 10 });
      drawDiagramNode(svg, 225, 72, 110, 52, "ROUTERS", colors, { fill: colors.fill, fontSize: 10 });
      drawDiagramNode(svg, 425, 72, 110, 52, "SERVER", colors, { fontSize: 10 });
      svg.append(
        svgElement("path", { d: "M136 98h88m-8-7 8 7-8 7M336 98h88m-8-7 8 7-8 7", fill: "none", stroke: colors.accent, "stroke-width": 3 }),
        svgElement("text", { x: 280, y: 22, fill: colors.ink, "text-anchor": "middle", "font-size": 9, "font-family": "sans-serif", "font-weight": 800 }, "PACKETS → ADDRESSING → ROUTING"),
        svgElement("path", { d: "M135 116c70 24 190 24 289 0", fill: "none", stroke: "#39a07b", "stroke-width": 2, "stroke-dasharray": "5 4" }),
      );
    } else if (title === "Computer Vision") {
      svg.append(svgElement("rect", { x: 35, y: 52, width: 120, height: 82, rx: 8, fill: "#eef1ff", stroke: colors.line, "stroke-width": 2 }));
      [[75,78],[105,108],[128,72],[92,125],[56,112]].forEach(([cx,cy],i)=>svg.append(svgElement("rect",{x:cx-7,y:cy-7,width:14,height:14,rx:2,fill:["#5877df","#d15f7c","#39a07b"][i%3],opacity:0.8})));
      svg.append(svgElement("rect",{x:285,y:45,width:210,height:92,rx:8,fill:"#fff",stroke:colors.line,"stroke-width":2}),svgElement("rect",{x:305,y:62,width:75,height:58,rx:4,fill:"none",stroke:"#5877df","stroke-width":2}),svgElement("rect",{x:405,y:78,width:68,height:43,rx:4,fill:"none",stroke:"#d15f7c","stroke-width":2}));
      svg.append(svgElement("path",{d:"M156 93h128m-10-7 10 7-10 7",fill:"none",stroke:colors.accent,"stroke-width":3}),svgElement("text",{x:280,y:22,fill:colors.ink,"text-anchor":"middle","font-size":9,"font-family":"sans-serif","font-weight":800},"PIXELS → FEATURE MAPS → OBJECT BOUNDING BOXES"));
    } else if (title === "Dropout") {
      [80, 170, 260, 350, 440].forEach((x, i) => {
        [55, 92, 129].forEach((y, j) => {
          const dropped = (i + j) % 4 === 1;
          svg.append(svgElement("circle", { cx: x, cy: y, r: 13, fill: dropped ? "#eef0f5" : colors.accent, stroke: dropped ? "#9aa4b4" : "#fff", "stroke-width": 2 }));
          if (dropped) svg.append(svgElement("path", { d: `M${x - 7} ${y - 7}l14 14m0-14-14 14`, stroke: "#d15f7c", "stroke-width": 2 }));
        });
      });
      svg.append(svgElement("text", { x: 280, y: 18, fill: colors.ink, "text-anchor": "middle", "font-size": 9, "font-family": "sans-serif", "font-weight": 800 }, "RANDOMLY DROPPED UNITS → ROBUST FEATURES"));
    } else if (title === "Data Structures") {
      [["ARRAY", "0 1 2"],["HASH MAP", "k → v"],["TREE", "node / branches"]].forEach((part,i)=>{
        drawDiagramNode(svg,25+i*180,58,150,70,`${part[0]}\n${part[1]}`,colors,{fill:i===2?colors.fill:"#fff",fontSize:10});
      });
    } else if (title === "Object-Oriented Programming (OOP)") {
      drawDiagramNode(svg,55,42,160,100,"CLASS\nfields + methods",colors,{fill:"#fff",fontSize:11});
      drawDiagramNode(svg,345,42,160,100,"OBJECT\ninstance state",colors,{fill:colors.fill,fontSize:11});
      svg.append(svgElement("path",{d:"M216 92h128m-10-8 10 8-10 8",fill:"none",stroke:colors.accent,"stroke-width":3}),svgElement("text",{x:280,y:25,fill:colors.ink,"text-anchor":"middle","font-size":9,"font-family":"sans-serif","font-weight":800},"INSTANTIATE"));
    } else if (title.includes("CNN") || title.includes("Convolution")) {
      const maps = [[35,58,82,78],[145,48,70,98],[245,58,58,78],[345,68,48,58],[448,74,72,46]];
      maps.forEach(([x,y,w,h],i)=>{svg.append(svgElement("rect",{x,y,width:w,height:h,rx:3,fill:i%2?"#e8edff":"#fff",stroke:colors.line,"stroke-width":2,transform:`skewY(-8)`}),svgElement("text",{x:x+w/2,y:y+h+18,fill:colors.ink,"text-anchor":"middle","font-size":9,"font-family":"sans-serif","font-weight":700},["Input","Conv","Pool","Flatten","Dense"][i]))});
      svg.append(svgElement("path",{d:"M118 96h25m145-1h25m86-6h18",stroke:colors.accent,"stroke-width":2.5,"stroke-linecap":"round"}));
    } else if (title.includes("Transformer") || title.includes("Attention")) {
      ["TOKENS","Q / K / V","ATTENTION","RESIDUAL","OUTPUT"].forEach((label,i)=>drawDiagramNode(svg,18+i*108,62,92,58,label,{...colors,fill:i===2?colors.fill:"#fff"}, {fontSize:i===2?10:9}));
      svg.append(svgElement("path",{d:"M111 91h14m83-1h14m83-1h14m83-1h14",stroke:colors.accent,"stroke-width":2,"stroke-dasharray":"3 2"}));
      svg.append(svgElement("path",{d:"M180 46c55-18 110-18 168 0",fill:"none",stroke:"#39a07b","stroke-width":2,"stroke-dasharray":"4 3"}));
    } else if (title.includes("Random Forest") || title.includes("Forest")) {
      [105,280,455].forEach((x,i)=>{
        svg.append(svgElement("circle",{cx:x,cy:54,r:12,fill:"#fff",stroke:colors.accent,"stroke-width":2}),svgElement("path",{d:`M${x} 66v20M${x} 86l-48 30m48-30 48 30`,stroke:colors.line,"stroke-width":2}));
        drawDiagramNode(svg,x-48,116,96,34,[`Tree ${i+1}`, "leaf vote"][i%2],colors,{fontSize:9});
      });
      svg.append(svgElement("text",{x:280,y:22,fill:colors.ink,"text-anchor":"middle","font-size":10,"font-family":"sans-serif","font-weight":800},"PARALLEL TREES → MAJORITY VOTE"));
    } else if (title.includes("MLP") || title.includes("Perceptron") || title.includes("Neural")) {
      const xs=[85,230,375,485], sizes=[3,5,5,2];
      xs.forEach((x,layer)=>{
        for(let node=0;node<sizes[layer];node+=1){
          const denominator=sizes[layer]-1||1;
          const y=42+node*(100/denominator);
          svg.append(svgElement("circle",{cx:x,cy:y,r:8,fill:layer===3?"#d15f7c":"#5877df",stroke:"#fff","stroke-width":2}));
        }
      });
      for(let a=0;a<sizes[0];a+=1) {
        for(let b=0;b<sizes[1];b+=1) {
          svg.append(svgElement("line",{x1:93,y1:42+a*50,x2:222,y2:42+b*25,stroke:"#c5cfed","stroke-width":0.8}));
        }
      }
      ["INPUT","HIDDEN","HIDDEN","OUTPUT"].forEach((label,i)=>svg.append(svgElement("text",{x:xs[i],y:174,fill:colors.ink,"text-anchor":"middle","font-size":8,"font-family":"sans-serif","font-weight":800},label)));
    } else if (title === "Artificial Intelligence" || title === "Deep Learning") {
      const labels = title === "Deep Learning" ? ["Input","Hidden layers","Representation","Output"] : ["Perceive","Reason","Learn","Act"];
      labels.forEach((label,i)=>drawDiagramNode(svg,20+i*132,68,112,52,label,colors,{fill:i===2?colors.fill:"#fff",fontSize:9}));
      svg.append(svgElement("path",{d:"M132 94h18m114 0h18m114 0h18",stroke:colors.accent,"stroke-width":2.5}));
    } else {
      const points = [[90,92],[280,45],[470,92]];
      [[0,1],[1,2],[0,2]].forEach(([a,b])=>svg.append(svgElement("path",{d:`M${points[a][0]} ${points[a][1]}L${points[b][0]} ${points[b][1]}`,stroke:colors.line,"stroke-width":3})));
      points.forEach(([cx,cy],index)=>{svg.append(svgElement("circle",{cx,cy,r:30,fill:"#fff",stroke:colors.line,"stroke-width":3}),svgElement("text",{x:cx,y:cy+56,fill:colors.ink,"text-anchor":"middle","font-size":11,"font-family":"sans-serif","font-weight":700},[first,second,third][index]))});
    }
  } else if (concept[3] === "matrix") {
    if (concept[0] === "Confusion Matrix") {
      const cells = [
        { x: 176, y: 54, w: 104, h: 48, value: "42", label: "TP", fill: "#bfe6d5" },
        { x: 280, y: 54, w: 104, h: 48, value: "8", label: "FP", fill: "#f7d3dc" },
        { x: 176, y: 102, w: 104, h: 48, value: "6", label: "FN", fill: "#f7e1bd" },
        { x: 280, y: 102, w: 104, h: 48, value: "44", label: "TN", fill: "#d6e0fa" },
      ];
      svg.append(
        svgElement("text", { x: 280, y: 28, fill: colors.ink, "text-anchor": "middle", "font-size": 10, "font-family": "sans-serif", "font-weight": 800 }, "PREDICTED"),
        svgElement("text", { x: 228, y: 43, fill: colors.ink, "text-anchor": "middle", "font-size": 8, "font-family": "sans-serif", "font-weight": 700 }, "Positive"),
        svgElement("text", { x: 332, y: 43, fill: colors.ink, "text-anchor": "middle", "font-size": 8, "font-family": "sans-serif", "font-weight": 700 }, "Negative"),
        svgElement("text", { x: 105, y: 82, fill: colors.ink, "text-anchor": "middle", "font-size": 9, "font-family": "sans-serif", "font-weight": 700 }, "Actual +"),
        svgElement("text", { x: 105, y: 130, fill: colors.ink, "text-anchor": "middle", "font-size": 9, "font-family": "sans-serif", "font-weight": 700 }, "Actual −"),
      );
      cells.forEach((cell)=>{svg.append(svgElement("rect",{x:cell.x,y:cell.y,width:cell.w,height:cell.h,rx:7,fill:cell.fill,stroke:"#fff","stroke-width":2}),svgElement("text",{x:cell.x+cell.w/2,y:cell.y+25,fill:colors.ink,"text-anchor":"middle","font-size":16,"font-family":"sans-serif","font-weight":800},cell.value),svgElement("text",{x:cell.x+cell.w/2,y:cell.y+41,fill:colors.ink,"text-anchor":"middle","font-size":9,"font-family":"sans-serif","font-weight":800},cell.label))});
    } else if (concept[0] === "Collaborative Filtering") {
      svg.append(svgElement("text",{x:280,y:22,fill:colors.ink,"text-anchor":"middle","font-size":9,"font-family":"sans-serif","font-weight":800},"USER × ITEM INTERACTION MATRIX"));
      for(let r=0;r<4;r+=1)for(let c=0;c<6;c+=1){const fill=(r+c)%3===0?"#5877df":(r+c)%3===1?"#d15f7c":"#edf0f5";svg.append(svgElement("rect",{x:95+c*62,y:42+r*28,width:52,height:20,rx:4,fill,opacity:fill=== "#edf0f5"?1:0.75}))}
      svg.append(svgElement("path",{d:"M445 105l44-55m-10 0h10v10",fill:"none",stroke:"#39a07b","stroke-width":2}),svgElement("text",{x:487,y:48,fill:"#39a07b","text-anchor":"end","font-size":8,"font-family":"sans-serif","font-weight":800},"RECOMMEND"));
    } else if (concept[0] === "Databases") {
      [["USERS","id · name"],["ORDERS","id · user_id"],["RESULT","query output"]].forEach((table,i)=>drawDiagramNode(svg,25+i*180,62,150,62,`${table[0]}\n${table[1]}`,colors,{fill:i===2?colors.fill:"#fff",fontSize:10}));
      svg.append(svgElement("path",{d:"M176 93h27m155-1h27",stroke:colors.accent,"stroke-width":2.5}),svgElement("text",{x:280,y:28,fill:colors.ink,"text-anchor":"middle","font-size":9,"font-family":"sans-serif","font-weight":800},"TABLES → QUERY → RESULTS"));
    } else if (concept[0] === "Encoding Methods") {
      drawDiagramNode(svg,25,62,130,58,"Red",colors,{fontSize:11});
      ["[1,0,0]","[0,1,0]","[0,0,1]"].forEach((code,i)=>drawDiagramNode(svg,220+i*100,62,82,58,code,colors,{fill:i===0?colors.fill:"#fff",fontSize:9}));
      svg.append(svgElement("path",{d:"M156 91h62",stroke:colors.accent,"stroke-width":3}),svgElement("text",{x:280,y:28,fill:colors.ink,"text-anchor":"middle","font-size":9,"font-family":"sans-serif","font-weight":800},"CATEGORICAL VALUE → ONE-HOT VECTOR"));
    } else if (concept[0] === "Game Theory") {
      [[220,55,"A","B"],[220,105,"C","D"]].forEach(([x,y,a,b])=>{svg.append(svgElement("rect",{x,y,width:120,height:42,rx:6,fill:"#fff",stroke:colors.line,"stroke-width":1.5}),svgElement("text",{x:x+60,y:y+26,fill:colors.ink,"text-anchor":"middle","font-size":10,"font-family":"sans-serif","font-weight":800},`${a} / ${b}`))});
      svg.append(svgElement("text",{x:280,y:22,fill:colors.ink,"text-anchor":"middle","font-size":9,"font-family":"sans-serif","font-weight":800},"PAYOFF MATRIX"));
    } else if (concept[0] === "Linear Algebra") {
      [[105,92],[230,92],[355,92],[480,92]].forEach(([x,y],i)=>svg.append(svgElement("circle",{cx:x,cy:y,r:i===3?24:18,fill:i===3?colors.fill:"#fff",stroke:colors.line,"stroke-width":2}),svgElement("text",{x,y:y+4,fill:colors.ink,"text-anchor":"middle","font-size":9,"font-family":"sans-serif","font-weight":800},["v","M","Mv","y"][i])));
      svg.append(svgElement("path",{d:"M124 92h88m37 0h88m37 0h88",stroke:colors.accent,"stroke-width":2}));
    } else {
      const labels=[first,second,third];
      labels.forEach((label,column)=>{svg.append(svgElement("text",{x:154+column*128,y:36,fill:colors.ink,"text-anchor":"middle","font-size":11,"font-family":"sans-serif","font-weight":700},label));for(let row=0;row<3;row++)svg.append(svgElement("rect",{x:108+column*128,y:51+row*33,width:92,height:24,rx:5,fill:(row+column)%2?"#fff":colors.fill,stroke:colors.line,"stroke-width":1.5}))});
    }
  } else if (concept[3] === "tree") {
    const title=concept[0];
    if(title==="Iterative Dichotomiser 3 (ID3, Entropy, Information Gain)") {
      svg.append(svgElement("path",{d:"M280 64v34M280 98H120v22m160-22h160v22",fill:"none",stroke:colors.line,"stroke-width":3,"stroke-linecap":"round"}));
      drawDiagramNode(svg,190,22,180,42,"Choose highest gain",colors,{fill:colors.fill,fontSize:10});
      drawDiagramNode(svg,40,120,160,44,"Entropy: low",colors,{fontSize:10});
      drawDiagramNode(svg,360,120,160,44,"Entropy: lower",colors,{fontSize:10});
      svg.append(svgElement("line",{x1:120,y1:120,x2:120,y2:164,stroke:"#39a07b","stroke-width":2}),svgElement("line",{x1:440,y1:120,x2:440,y2:164,stroke:"#d15f7c","stroke-width":2}));
      svg.append(svgElement("text",{x:280,y:18,fill:colors.ink,"text-anchor":"middle","font-size":9,"font-family":"sans-serif","font-weight":800},"ID3: SPLIT ON INFORMATION GAIN"));
      svg.append(svgElement("text",{x:280,y:174,fill:colors.ink,"text-anchor":"middle","font-size":8,"font-family":"sans-serif","font-weight":800},"Gain = Entropy(parent) − weighted Entropy(children)"));
    } else if(title==="Causal Reasoning") {
      drawDiagramNode(svg,30,58,150,58,"CONFOUNDER",colors,{fontSize:10});
      drawDiagramNode(svg,205,58,150,58,"TREATMENT",colors,{fill:colors.fill,fontSize:10});
      drawDiagramNode(svg,380,58,150,58,"OUTCOME",colors,{fontSize:10});
      svg.append(svgElement("path",{d:"M180 87h24m176-1h0M356 87h23",stroke:colors.accent,"stroke-width":2.5}),svgElement("path",{d:"M105 57L280 30l180 27",fill:"none",stroke:"#d15f7c","stroke-width":2,"stroke-dasharray":"5 4"}));
    } else if(title==="Dependency Parsing") {
      ["The","cat","sleeps"].forEach((word,i)=>drawDiagramNode(svg,55+i*160,105,120,42,word,colors,{fontSize:11}));
      svg.append(svgElement("path",{d:"M115 104C115 62 275 62 275 104M275 104C275 62 435 62 435 104",fill:"none",stroke:colors.accent,"stroke-width":2}),svgElement("text",{x:275,y:28,fill:colors.ink,"text-anchor":"middle","font-size":9,"font-family":"sans-serif","font-weight":800},"ROOT VERB + SUBJECT / OBJECT DEPENDENCIES"));
    } else if(title.includes("Adversarial Search")||title==="Searching Algorithms"||title==="Uninformed Search"||title.includes("Informed Search")) {
      drawDiagramNode(svg,205,18,150,42,title.includes("Adversarial")?"MINIMAX":"SEARCH FRONTIER",colors,{fontSize:10});
      svg.append(svgElement("path",{d:"M280 60v25M280 85H115v25m165-25h165v25",fill:"none",stroke:colors.line,"stroke-width":2.5}));
      drawDiagramNode(svg,35,112,160,44,title.includes("Adversarial")?"Opponent move":"Dequeue state",colors,{fontSize:9});
      drawDiagramNode(svg,365,112,160,44,title.includes("Adversarial")?"Our best move":"Goal / heuristic",colors,{fontSize:9});
    } else if(title.includes("Decision Tree")||title==="Hierarchical Clustering"||title==="Searching Algorithms"||title.includes("Search")) {
      svg.append(svgElement("path",{d:"M280 64v28M280 92H116v24m164-24h164v24M116 116v20m164-20v20m164-20v20",fill:"none",stroke:colors.line,"stroke-width":3,"stroke-linecap":"round"}));
      drawDiagramNode(svg,188,22,184,42,title.includes("Decision")?"Feature X <= 0.5":"Search state",colors,{fontSize:11});
      drawDiagramNode(svg,36,116,160,42,title.includes("Decision")?"Leaf: Class A":"Unvisited branch",colors,{fontSize:10});
      drawDiagramNode(svg,364,116,160,42,title.includes("Decision")?"Leaf: Class B":"Goal / prune",colors,{fontSize:10});
      svg.append(svgElement("text",{x:188,y:106,fill:"#39a07b","text-anchor":"middle","font-size":9,"font-family":"sans-serif","font-weight":800},"True"),svgElement("text",{x:372,y:106,fill:"#d15f7c","text-anchor":"middle","font-size":9,"font-family":"sans-serif","font-weight":800},"False"));
    } else {
      svg.append(svgElement("path",{d:"M280 64v27M280 91H115v22m165-22h165v22",fill:"none",stroke:colors.line,"stroke-width":3,"stroke-linecap":"round"}));
      drawDiagramNode(svg,188,24,184,42,first,colors);
      drawDiagramNode(svg,35,115,160,42,second,colors);
      drawDiagramNode(svg,365,115,160,42,third,colors);
    }
  } else if (concept[3] === "cycle") {
    const title=concept[0];
    if(title==="Agentic AI (AI Agents)") {
      drawDiagramNode(svg,25,68,112,52,"GOAL",colors,{fontSize:10});
      drawDiagramNode(svg,224,68,112,52,"PLAN",colors,{fill:colors.fill,fontSize:10});
      drawDiagramNode(svg,423,68,112,52,"USE TOOLS",colors,{fontSize:10});
      svg.append(
        svgElement("path",{d:"M138 94h84m-8-7 8 7-8 7M337 94h84m-8-7 8 7-8 7",fill:"none",stroke:colors.accent,"stroke-width":3}),
        svgElement("path",{d:"M423 130H137m10-8-10 8 10 8",fill:"none",stroke:"#39a07b","stroke-width":2,"stroke-dasharray":"5 4"}),
        svgElement("text",{x:280,y:22,fill:colors.ink,"text-anchor":"middle","font-size":9,"font-family":"sans-serif","font-weight":800},"PERCEIVE → PLAN → ACT → OBSERVE → REVISE"),
        svgElement("text",{x:280,y:152,fill:"#39a07b","text-anchor":"middle","font-size":9,"font-family":"sans-serif","font-weight":800},"FEEDBACK LOOP"),
      );
    } else if(title==="Robotics") {
      drawDiagramNode(svg,25,68,112,52,"SENSE",colors,{fontSize:10});
      drawDiagramNode(svg,224,68,112,52,"PLAN",colors,{fill:colors.fill,fontSize:10});
      drawDiagramNode(svg,423,68,112,52,"ACTUATE",colors,{fontSize:10});
      svg.append(
        svgElement("path",{d:"M138 94h84m-8-7 8 7-8 7M337 94h84m-8-7 8 7-8 7",fill:"none",stroke:colors.accent,"stroke-width":3}),
        svgElement("path",{d:"M423 130H137m10-8-10 8 10 8",fill:"none",stroke:"#39a07b","stroke-width":2,"stroke-dasharray":"5 4"}),
        svgElement("text",{x:280,y:22,fill:colors.ink,"text-anchor":"middle","font-size":9,"font-family":"sans-serif","font-weight":800},"PERCEPTION → PLANNING → CONTROL LOOP"),
      );
    } else if(title.includes("Reinforcement")||title.includes("Q-Learning")||title.includes("Policy")) {
      drawDiagramNode(svg,55,58,145,58,"AGENT",colors,{fontSize:12});
      drawDiagramNode(svg,360,58,145,58,"ENVIRONMENT",colors,{fill:colors.fill,fontSize:11});
      svg.append(
        svgElement("path",{d:"M202 75h155m-12-8 12 8-12 8",fill:"none",stroke:"#5877df","stroke-width":3,"stroke-linecap":"round"}),
        svgElement("path",{d:"M357 105H202m12-8-12 8 12 8",fill:"none",stroke:"#d15f7c","stroke-width":3,"stroke-linecap":"round"}),
        svgElement("text",{x:280,y:62,fill:colors.ink,"text-anchor":"middle","font-size":9,"font-family":"sans-serif","font-weight":800},"ACTION"),
        svgElement("text",{x:280,y:128,fill:colors.ink,"text-anchor":"middle","font-size":9,"font-family":"sans-serif","font-weight":800},"STATE + REWARD"),
      );
    } else if(title.includes("RNN")||title.includes("LSTM")||title.includes("GRU")||title.includes("Recurrent")) {
      ["xₜ₋₁","xₜ","xₜ₊₁"].forEach((x,i)=>{const cx=120+i*160;drawDiagramNode(svg,cx-55,69,110,52,`${x}\n→ hₜ`,colors,{fontSize:10});if(i<2)svg.append(svgElement("path",{d:`M${cx+57} 95h48m-8-7 8 7-8 7`,fill:"none",stroke:colors.accent,"stroke-width":2.5}))});
      svg.append(svgElement("path",{d:"M174 55C250 25 330 25 422 55",fill:"none",stroke:"#39a07b","stroke-width":2,"stroke-dasharray":"5 4"}),svgElement("text",{x:280,y:18,fill:colors.ink,"text-anchor":"middle","font-size":9,"font-family":"sans-serif","font-weight":800},"HIDDEN STATE LOOP"));
    } else if(title.includes("Gradient")||title.includes("SGD")||title.includes("Batch")) {
      svg.append(svgElement("path",{d:"M45 145H515",stroke:colors.ink,"stroke-width":1.5}),svgElement("path",{d:"M80 132C130 110 170 45 245 72S360 145 470 55",fill:"none",stroke:colors.accent,"stroke-width":3}));
      [[80,132],[170,45],[245,72],[360,145],[470,55]].forEach(([x,y],i)=>svg.append(svgElement("circle",{cx:x,cy:y,r:i===3?7:4,fill:i===3?"#39a07b":colors.accent,stroke:"#fff","stroke-width":2})));
      svg.append(svgElement("text",{x:280,y:18,fill:colors.ink,"text-anchor":"middle","font-size":9,"font-family":"sans-serif","font-weight":800},"SAMPLE → ESTIMATE GRADIENT → UPDATE WEIGHTS"));
    } else if(title==="GANs (Generative Adversarial Networks)") {
      drawDiagramNode(svg,35,62,145,58,"GENERATOR",colors,{fontSize:11});
      drawDiagramNode(svg,208,62,145,58,"FAKE / REAL",colors,{fill:colors.fill,fontSize:10});
      drawDiagramNode(svg,381,62,145,58,"DISCRIMINATOR",colors,{fontSize:10});
      svg.append(svgElement("path",{d:"M181 91h25m173 0h25",stroke:colors.accent,"stroke-width":3}),svgElement("path",{d:"M380 120H180m12-8-12 8 12 8",stroke:"#d15f7c","stroke-width":2,"stroke-dasharray":"4 3"}));
    } else if(title.includes("Evolutionary")||title.includes("Genetic")||title.includes("Population")) {
      ["PARENTS","VARIATION","FITNESS","NEXT POPULATION"].forEach((label,i)=>drawDiagramNode(svg,20+i*132,68,112,52,label,colors,{fill:i===2?colors.fill:"#fff",fontSize:9}));
      svg.append(svgElement("path",{d:"M132 94h18m114 0h18m114 0h18",stroke:colors.accent,"stroke-width":2.5}));
    } else if(title==="Augmentation") {
      drawDiagramNode(svg,35,64,130,58,"ORIGINAL",colors,{fontSize:10});
      ["Flip","Crop","Rotate"].forEach((label,i)=>drawDiagramNode(svg,225+i*105,38+i*26,92,42,label,colors,{fill:i===1?colors.fill:"#fff",fontSize:9}));
      svg.append(svgElement("path",{d:"M166 93h58m-10-8 10 8-10 8",stroke:colors.accent,"stroke-width":2.5}));
    } else if(title==="Cross-Validation") {
      for(let fold=0;fold<5;fold+=1){
        svg.append(svgElement("rect",{x:55+fold*92,y:60,width:82,height:38,rx:6,fill:fold===2?colors.fill:"#fff",stroke:colors.line,"stroke-width":1.5}));
        svg.append(svgElement("text",{x:96+fold*92,y:84,fill:colors.ink,"text-anchor":"middle","font-size":9,"font-family":"sans-serif","font-weight":800},fold===2?"VALIDATE":"TRAIN"));
      }
      svg.append(svgElement("text",{x:280,y:18,fill:colors.ink,"text-anchor":"middle","font-size":9,"font-family":"sans-serif","font-weight":800},"ROTATING FOLDS → AVERAGE SCORE"));
    } else if(title==="Intelligent Systems") {
      ["SENSE","REASON","DECIDE","ACT"].forEach((label,i)=>drawDiagramNode(svg,28+i*132,68,112,52,label,colors,{fill:i===1?colors.fill:"#fff",fontSize:10}));
      svg.append(svgElement("path",{d:"M140 94h18m114 0h18m114 0h18",stroke:colors.accent,"stroke-width":2.5}));
    } else if(title==="Batch Size and Epoch"||title==="Mini-Batch Gradient Descent") {
      ["FULL DATA","BATCH 1","BATCH 2","UPDATE"].forEach((label,i)=>drawDiagramNode(svg,20+i*132,68,112,52,label,colors,{fill:i===3?colors.fill:"#fff",fontSize:9}));
      svg.append(svgElement("path",{d:"M132 94h18m114 0h18m114 0h18",stroke:colors.accent,"stroke-width":2.5}));
    } else if(title==="Temporal-Difference Learning"||title==="SARSA") {
      drawDiagramNode(svg,35,62,120,58,"STATE Sₜ",colors,{fontSize:10});
      drawDiagramNode(svg,220,62,120,58,"ACTION Aₜ",colors,{fill:colors.fill,fontSize:10});
      drawDiagramNode(svg,405,62,120,58,"Rₜ + γVₜ₊₁",colors,{fontSize:10});
      svg.append(svgElement("path",{d:"M156 91h62m72 0h113",stroke:colors.accent,"stroke-width":3}),svgElement("text",{x:280,y:22,fill:colors.ink,"text-anchor":"middle","font-size":9,"font-family":"sans-serif","font-weight":800},"TD TARGET"));
    } else {
      const positions=[[22,68],[207,26],[393,98]];
      svg.append(svgElement("path",{d:"M170 79 207 65m145 27 41 20M407 91 352 54M206 46 170 64",fill:"none",stroke:colors.line,"stroke-width":3,"stroke-linecap":"round"}));
      [first,second,third].forEach((label,index)=>drawDiagramNode(svg,positions[index][0],positions[index][1],145,44,label,colors,{fontSize:11}));
    }
  } else if (concept[3] === "tokens") {
    const title=concept[0];
    const words=title.includes("NER")||title.includes("Named Entity")?["Paris","ORG","LOC"]:title==="POS Tagging"?["The","cat","sleeps"]:["The","data","pipeline"];
    const tags=title==="POS Tagging"?["DET","NOUN","VERB"]:title.includes("NER")||title.includes("Named Entity")?["ENTITY","NAME","TYPE"]:["TEXT","SUBWORD","TOKEN"];
    words.forEach((word,index)=>{const w=index===1?70:62,x=35+index*82;svg.append(svgElement("rect",{x,y:48,width:w,height:38,rx:19,fill:index===1?colors.fill:"#fff",stroke:colors.line,"stroke-width":1.5}),svgElement("text",{x:x+w/2,y:72,fill:colors.ink,"text-anchor":"middle","font-size":11,"font-family":"sans-serif","font-weight":700},word),svgElement("text",{x:x+w/2,y:104,fill:colors.accent,"text-anchor":"middle","font-size":8,"font-family":"sans-serif","font-weight":800},tags[index]))});
    svg.append(svgElement("path",{d:"M300 67h30m-8-7 8 7-8 7",stroke:colors.accent,"stroke-width":2.5,"stroke-linecap":"round"}));
    drawDiagramNode(svg,342,48,170,58,title.includes("Prompt")?"PROMPT + CONTEXT":"EMBEDDING / OUTPUT",colors,{fill:colors.fill,fontSize:10});
  } else if (concept[3] === "bayes") {
    drawDiagramNode(svg,20,58,145,66,`${first}: 0.60`,colors,{fill:"#fff",fontSize:10});
    drawDiagramNode(svg,207,58,145,66,`${second}: P(B|A)`,colors,{fill:colors.fill,fontSize:10});
    drawDiagramNode(svg,395,58,145,66,`${third}: 0.72`,colors,{fill:"#fff",fontSize:10});
    svg.append(
      svgElement("path",{d:"M166 92h53m122 0h53",stroke:colors.line,"stroke-width":3,"stroke-linecap":"round"}),
      svgElement("path",{d:"m211 84 9 8-9 8m123-16 9 8-9 8",fill:"none",stroke:colors.accent,"stroke-width":2.5,"stroke-linecap":"round","stroke-linejoin":"round"}),
      svgElement("text",{x:280,y:26,fill:colors.ink,"text-anchor":"middle","font-size":12,"font-family":"serif","font-weight":800},"P(A|B) = P(B|A) · P(A) / P(B)"),
      svgElement("text",{x:280,y:156,fill:colors.ink,"text-anchor":"middle","font-size":9,"font-family":"sans-serif","font-weight":700},"PRIOR × LIKELIHOOD → NORMALIZED POSTERIOR"),
    );
  } else if (concept[3] === "compare") {
    if(concept[0].includes("Underfitting")||concept[0].includes("Overfitting")||concept[0].includes("Bias-Variance")) {
      svg.append(svgElement("path",{d:"M70 145H520",stroke:colors.ink,"stroke-width":1.5}),svgElement("path",{d:"M90 55C170 100 240 138 320 90S430 62 500 48",fill:"none",stroke:"#5877df","stroke-width":3}),svgElement("path",{d:"M90 138C170 75 260 55 320 75S430 112 500 140",fill:"none",stroke:"#d15f7c","stroke-width":3,"stroke-dasharray":"6 4"}),svgElement("text",{x:280,y:18,fill:colors.ink,"text-anchor":"middle","font-size":9,"font-family":"sans-serif","font-weight":800},"MODEL COMPLEXITY → BIAS / VARIANCE"));
    } else if(concept[0]==="Baseline") {
      svg.append(svgElement("path",{d:"M70 145H520",stroke:colors.ink,"stroke-width":1.5}),svgElement("rect",{x:130,y:95,width:100,height:50,rx:6,fill:"#edf0f5",stroke:colors.line,"stroke-width":2}),svgElement("rect",{x:330,y:55,width:100,height:90,rx:6,fill:colors.fill,stroke:colors.accent,"stroke-width":2}),svgElement("text",{x:180,y:125,fill:colors.ink,"text-anchor":"middle","font-size":9,"font-family":"sans-serif","font-weight":800},"BASELINE"),svgElement("text",{x:380,y:105,fill:colors.ink,"text-anchor":"middle","font-size":9,"font-family":"sans-serif","font-weight":800},"NEW MODEL"));
    } else if(concept[0]==="Binary Classification"||concept[0]==="Multiclass Classification") {
      const labels=concept[0]==="Binary Classification"?["Class 0","Class 1"]:["Class A","Class B","Class C"];
      labels.forEach((label,i)=>drawDiagramNode(svg,35+i*(concept[0]==="Binary Classification"?260:170),68,150,58,label,colors,{fill:i===1?colors.fill:"#fff",fontSize:10}));
      svg.append(svgElement("text",{x:280,y:22,fill:colors.ink,"text-anchor":"middle","font-size":9,"font-family":"sans-serif","font-weight":800},"DECISION SCORES → CLASS LABEL"));
    } else if(concept[0]==="Evaluation Metrics") {
      [["Precision","TP/(TP+FP)"],["Recall","TP/(TP+FN)"],["F1","2PR/(P+R)"]].forEach((metric,i)=>drawDiagramNode(svg,25+i*180,62,150,58,`${metric[0]}\n${metric[1]}`,colors,{fill:i===1?colors.fill:"#fff",fontSize:9}));
    } else if(concept[0]==="LDA & QDA") {
      svg.append(svgElement("ellipse",{cx:190,cy:92,rx:95,ry:48,fill:"#5877df",opacity:0.12,stroke:"#5877df","stroke-width":2}),svgElement("ellipse",{cx:370,cy:92,rx:95,ry:48,fill:"#d15f7c",opacity:0.12,stroke:"#d15f7c","stroke-width":2}),svgElement("path",{d:"M280 35v114",stroke:colors.ink,"stroke-width":2,"stroke-dasharray":"5 4"}),svgElement("text",{x:280,y:18,fill:colors.ink,"text-anchor":"middle","font-size":9,"font-family":"sans-serif","font-weight":800},"SHARED COVARIANCE (LDA) / CLASS-SPECIFIC (QDA)"));
    } else if(concept[0].includes("Normalization")||concept[0].includes("Regularization")) {
      ["Raw values","Normalize / constrain","Stable model"].forEach((label,i)=>drawDiagramNode(svg,25+i*180,62,150,58,label,colors,{fill:i===1?colors.fill:"#fff",fontSize:10}));
      svg.append(svgElement("path",{d:"M176 91h28m124 0h28",stroke:colors.accent,"stroke-width":3}));
    } else if(concept[0]==="Semi-Supervised Learning") {
      [[100,70,"#39a07b"],[170,115,"#5877df"],[260,70,"#9aa4b4"],[330,115,"#9aa4b4"],[420,70,"#d15f7c"]].forEach(([x,y,color])=>svg.append(svgElement("circle",{cx:x,cy:y,r:8,fill:color,stroke:"#fff","stroke-width":2})));
      svg.append(svgElement("text",{x:280,y:22,fill:colors.ink,"text-anchor":"middle","font-size":9,"font-family":"sans-serif","font-weight":800},"LABELED ANCHORS + UNLABELED DATA"));
    } else if(concept[0]==="Training Set") {
      drawDiagramNode(svg,55,62,150,58,"TRAINING ROWS",colors,{fontSize:10});
      drawDiagramNode(svg,205,62,150,58,"FIT PARAMETERS",colors,{fill:colors.fill,fontSize:10});
      drawDiagramNode(svg,355,62,150,58,"LEARNED MODEL",colors,{fontSize:10});
      svg.append(svgElement("path",{d:"M206 91h-1m150 0h-1",stroke:colors.accent,"stroke-width":3}));
    } else if(concept[0]==="Training Set") {
      drawDiagramNode(svg,55,62,150,58,"TRAINING ROWS",colors,{fontSize:10});
      drawDiagramNode(svg,205,62,150,58,"FIT PARAMETERS",colors,{fill:colors.fill,fontSize:10});
      drawDiagramNode(svg,355,62,150,58,"LEARNED MODEL",colors,{fontSize:10});
      svg.append(svgElement("path",{d:"M206 91h-1m150 0h-1",stroke:colors.accent,"stroke-width":3}));
    } else if(concept[0].includes("Feature")||concept[0].includes("Class")||concept[0].includes("Imbalanced")) {
      [85,190,295,400].forEach((x,i)=>{const h=[42,78,108,58][i];svg.append(svgElement("rect",{x:x,y:145-h,width:72,height:h,rx:5,fill:i===2?colors.accent:colors.line}),svgElement("text",{x:x+36,y:162,fill:colors.ink,"text-anchor":"middle","font-size":8,"font-family":"sans-serif","font-weight":700},["A","B","C","D"][i]),svg.append(svgElement("text",{x:x+36,y:138-h,fill:colors.ink,"text-anchor":"middle","font-size":9,"font-family":"sans-serif","font-weight":800},["42","78","108","58"][i])))});
      svg.append(svgElement("path",{d:"M70 145H520",stroke:colors.ink,"stroke-width":1.5}),svgElement("text",{x:280,y:18,fill:colors.ink,"text-anchor":"middle","font-size":9,"font-family":"sans-serif","font-weight":800},"COMPARISON / DISTRIBUTION"));
    } else if (concept[0] === "Bayes Theorem") {
      svg.append(svgElement("rect", { x: 40, y: 40, width: 480, height: 104, rx: 10, fill: "#fff", stroke: colors.line, "stroke-width": 2 }));
      svg.append(svgElement("text", { x: 280, y: 95, fill: colors.ink, "text-anchor": "middle", "font-size": 26, "font-family": "sans-serif", "font-weight": 800 }, "P(H|E) = P(E|H)·P(H) / P(E)"));
      svg.append(svgElement("text", { x: 280, y: 125, fill: colors.accent, "text-anchor": "middle", "font-size": 10, "font-family": "sans-serif", "font-weight": 700 }, "POSTERIOR = LIKELIHOOD × PRIOR / EVIDENCE"));
    } else if (concept[0] === "Normal Distribution") {
      svg.append(svgElement("path", { d: "M40 150 C100 148 140 140 180 110 C220 70 260 40 280 38 C300 40 340 70 380 110 C420 140 460 148 520 150", fill: "none", stroke: colors.accent, "stroke-width": 3 }));
      [60, 90, 120, 150, 180, 210, 240, 270, 300, 330, 360, 390, 420, 450, 480].forEach((x, i) => {
        const h = [6, 12, 22, 38, 58, 78, 96, 108, 96, 78, 58, 38, 22, 12, 6][i];
        svg.append(svgElement("rect", { x: x - 12, y: 150 - h, width: 24, height: h, fill: colors.line, stroke: "#fff", "stroke-width": 1 }));
      });
      svg.append(svgElement("line", { x1: 280, y1: 30, x2: 280, y2: 155, stroke: colors.ink, "stroke-width": 1.5, "stroke-dasharray": "4 3" }));
      svg.append(svgElement("text", { x: 280, y: 22, fill: colors.ink, "text-anchor": "middle", "font-size": 9, "font-family": "sans-serif", "font-weight": 800 }, "BELL-SHAPED HISTOGRAM + DENSITY"));
    } else if (concept[0] === "Poisson Distribution") {
      [[60, 30], [120, 70], [180, 110], [240, 135], [300, 145], [360, 135], [420, 110], [480, 70]].forEach(([x, h], i) => {
        svg.append(svgElement("rect", { x: x - 22, y: 150 - h, width: 44, height: h, rx: 4, fill: i === 4 ? colors.accent : colors.line, stroke: "#fff", "stroke-width": 1.5 }));
        svg.append(svgElement("text", { x, y: 165, fill: colors.ink, "text-anchor": "middle", "font-size": 9, "font-family": "sans-serif", "font-weight": 700 }, String(i)));
      });
      svg.append(svgElement("text", { x: 280, y: 22, fill: colors.ink, "text-anchor": "middle", "font-size": 9, "font-family": "sans-serif", "font-weight": 800 }, "EVENT COUNTS IN FIXED INTERVAL"));
    } else if (concept[0] === "Binomial and Bernoulli Distribution") {
      [0, 1, 2, 3, 4, 5].forEach((k, i) => {
        const h = [8, 40, 90, 120, 90, 40][i];
        svg.append(svgElement("rect", { x: 70 + i * 78, y: 150 - h, width: 56, height: h, rx: 4, fill: i === 2 || i === 3 ? colors.accent : colors.line, stroke: "#fff", "stroke-width": 1.5 }));
        svg.append(svgElement("text", { x: 98 + i * 78, y: 165, fill: colors.ink, "text-anchor": "middle", "font-size": 9, "font-family": "sans-serif", "font-weight": 700 }, `k=${k}`));
      });
      svg.append(svgElement("text", { x: 280, y: 22, fill: colors.ink, "text-anchor": "middle", "font-size": 9, "font-family": "sans-serif", "font-weight": 800 }, "BERNOULLI TRIALS → BINOMIAL COUNTS"));
    } else if (concept[0] === "Hypothesis Testing") {
      svg.append(svgElement("rect", { x: 60, y: 40, width: 220, height: 104, rx: 8, fill: "#fff", stroke: colors.line, "stroke-width": 2 }));
      svg.append(svgElement("rect", { x: 280, y: 40, width: 220, height: 104, rx: 8, fill: "#fff", stroke: colors.line, "stroke-width": 2 }));
      svg.append(svgElement("text", { x: 170, y: 62, fill: colors.ink, "text-anchor": "middle", "font-size": 10, "font-family": "sans-serif", "font-weight": 800 }, "NULL TRUE"));
      svg.append(svgElement("text", { x: 390, y: 62, fill: colors.ink, "text-anchor": "middle", "font-size": 10, "font-family": "sans-serif", "font-weight": 800 }, "NULL FALSE"));
      svg.append(svgElement("text", { x: 170, y: 95, fill: "#39a07b", "text-anchor": "middle", "font-size": 11, "font-family": "sans-serif", "font-weight": 800 }, "Correct"));
      svg.append(svgElement("text", { x: 170, y: 120, fill: "#d15f7c", "text-anchor": "middle", "font-size": 11, "font-family": "sans-serif", "font-weight": 800 }, "Type I Error"));
      svg.append(svgElement("text", { x: 390, y: 95, fill: "#d15f7c", "text-anchor": "middle", "font-size": 11, "font-family": "sans-serif", "font-weight": 800 }, "Type II Error"));
      svg.append(svgElement("text", { x: 390, y: 120, fill: "#39a07b", "text-anchor": "middle", "font-size": 11, "font-family": "sans-serif", "font-weight": 800 }, "Power"));
      svg.append(svgElement("text", { x: 280, y: 22, fill: colors.ink, "text-anchor": "middle", "font-size": 9, "font-family": "sans-serif", "font-weight": 800 }, "DECISION ERRORS: TYPE I vs TYPE II"));
    } else if (concept[0] === "Parameter Estimation") {
      [120, 220, 320, 420].forEach((x, i) => {
        svg.append(svgElement("circle", { cx: x, cy: 92, r: 6, fill: colors.accent }));
        svg.append(svgElement("line", { x1: x - 30, y1: 92, x2: x + 30, y2: 92, stroke: colors.accent, "stroke-width": 2 }));
      });
      svg.append(svgElement("line", { x1: 70, y1: 150, x2: 500, y2: 150, stroke: colors.ink, "stroke-width": 1.5 }));
      svg.append(svgElement("text", { x: 280, y: 22, fill: colors.ink, "text-anchor": "middle", "font-size": 9, "font-family": "sans-serif", "font-weight": 800 }, "POINT ESTIMATES WITH CONFIDENCE INTERVALS"));
    } else {
      drawDiagramNode(svg,30,55,205,72,first,colors,{fill:"#fff"});
      drawDiagramNode(svg,325,55,205,72,third,colors,{fill:colors.fill});
      svg.append(svgElement("text",{x:280,y:99,fill:colors.accent,"text-anchor":"middle","font-size":15,"font-family":"sans-serif","font-weight":800},second));
    }
  } else {
    const title=concept[0];
    if(title==="Cloud Computing") {
      drawDiagramNode(svg,205,18,150,44,"CLOUD SERVICES",colors,{fill:colors.fill,fontSize:10});
      ["USERS","COMPUTE","STORAGE","NETWORK"].forEach((label,i)=>{
        const positions=[[55,110],[205,110],[355,110],[505,110]];
        drawDiagramNode(svg,positions[i][0]-55,positions[i][1],110,52,label,colors,{fontSize:9});
        svg.append(svgElement("path",{d:`M280 62L${positions[i][0]} ${positions[i][1] - 8}`,fill:"none",stroke:i===2?"#39a07b":colors.line,"stroke-width":1.5,"stroke-dasharray":"4 3"}));
      });
      svg.append(svgElement("text",{x:280,y:166,fill:colors.ink,"text-anchor":"middle","font-size":9,"font-family":"sans-serif","font-weight":800},"ON-DEMAND  ·  ELASTIC  ·  MANAGED"));
    } else if(title==="Python for Machine Learning") {
      ["NUMPY","PANDAS","SKLEARN","PYTORCH"].forEach((label,i)=>drawDiagramNode(svg,20+i*132,68,112,52,label,colors,{fill:i===2?colors.fill:"#fff",fontSize:9}));
      svg.append(svgElement("path",{d:"M132 94h18m114 0h18m114 0h18",stroke:colors.accent,"stroke-width":2.5}));
    } else if(title==="Training, Validation, and Testing Sets") {
      ["TRAIN","VALIDATE","TEST"].forEach((label,i)=>drawDiagramNode(svg,35+i*180,68,140,58,label,colors,{fill:i===1?colors.fill:i===2?"#e2f4ec":"#e8edff",fontSize:10}));
      svg.append(svgElement("path",{d:"M176 97h38m124 0h38",stroke:colors.accent,"stroke-width":3}));
    } else if(title==="Algorithms"||title==="Problem Solving"||title==="Logic and Propositions") {
      ["DEFINE","DECOMPOSE","EXECUTE","VERIFY"].forEach((label,i)=>drawDiagramNode(svg,20+i*132,68,112,52,label,colors,{fill:i===2?colors.fill:"#fff",fontSize:9}));
      svg.append(svgElement("path",{d:"M132 94h18m114 0h18m114 0h18",stroke:colors.accent,"stroke-width":2.5}));
    } else if(title==="Autoencoders"||title==="Dimensionality Reduction"||title==="Transfer Learning and Fine-Tuning"||title==="Fine-Tuning"||title==="Pre-Trained Models") {
      ["INPUT","ENCODE / SOURCE","LATENT / TARGET","DECODE / OUTPUT"].forEach((label,i)=>drawDiagramNode(svg,15+i*138,68,118,52,label,colors,{fill:i===1||i===2?colors.fill:"#fff",fontSize:8}));
      svg.append(svgElement("path",{d:"M133 94h18m120 0h18m120 0h18",stroke:colors.accent,"stroke-width":2.5}));
    } else if(title==="Backpropagation"||title==="Batch Normalization"||title==="Generative AI"||title==="Natural Language Processing") {
      ["INPUT","PROCESS","NORMALIZE / SAMPLE","OUTPUT"].forEach((label,i)=>drawDiagramNode(svg,15+i*138,68,118,52,label,colors,{fill:i===2?colors.fill:"#fff",fontSize:8}));
      svg.append(svgElement("path",{d:"M133 94h18m120 0h18m120 0h18",stroke:colors.accent,"stroke-width":2.5}));
    } else if(title==="Policy (Reinforcement Learning)"||title==="Validation Set") {
      ["CANDIDATE","VALIDATE","SELECT","RE-EVALUATE"].forEach((label,i)=>drawDiagramNode(svg,15+i*138,68,118,52,label,colors,{fill:i===1?colors.fill:"#fff",fontSize:8}));
      svg.append(svgElement("path",{d:"M133 94h18m120 0h18m120 0h18",stroke:colors.accent,"stroke-width":2.5}));
    } else if(title.includes("Data")||title.includes("Pipeline")||title.includes("ETL")||title.includes("API")||title.includes("Development")||title.includes("Feature Engineering")||title.includes("Imputation")||title.includes("Encoding")) {
      ["SOURCE","TRANSFORM","MODEL / OUTPUT"].forEach((label,i)=>drawDiagramNode(svg,22+i*188,62,150,58,label,colors,{fill:i===1?colors.fill:"#fff",fontSize:10}));
      svg.append(svgElement("path",{d:"M174 91h34m-8-7 8 7-8 7m158-7h34m-8-7 8 7-8 7",fill:"none",stroke:colors.accent,"stroke-width":2.5,"stroke-linecap":"round","stroke-linejoin":"round"}));
    } else if(title.includes("Learning")||title.includes("Supervised")||title.includes("Unsupervised")) {
      drawDiagramNode(svg,22,62,150,58,"DATA",colors,{fontSize:11});
      drawDiagramNode(svg,205,62,150,58,"LEARN MODEL",colors,{fill:colors.fill,fontSize:10});
      drawDiagramNode(svg,388,62,150,58,"PREDICT",colors,{fontSize:11});
      svg.append(svgElement("path",{d:"M174 91h29m-8-7 8 7-8 7m160-7h29m-8-7 8 7-8 7",fill:"none",stroke:colors.accent,"stroke-width":2.5}));
    } else {
      drawDiagramNode(svg,20,58,155,64,first,colors);
      drawDiagramNode(svg,202,58,155,64,second,colors,{fill:colors.fill});
      drawDiagramNode(svg,385,58,155,64,third,colors);
      svg.append(svgElement("path",{d:"M176 90h24m-8-7 8 7-8 7m158-7h24m-8-7 8 7-8 7",fill:"none",stroke:colors.accent,"stroke-width":2.5,"stroke-linecap":"round","stroke-linejoin":"round"}));
    }
  }
  return svg;
}

function renderConcepts() {
  const query = elements.conceptSearch.value.trim().toLocaleLowerCase();
  const matches = concepts.filter((concept) =>
    concept[1] === activeConceptCategory &&
    concept.slice(0, 3).join(" ").toLocaleLowerCase().includes(query),
  );
  elements.conceptStatus.textContent = query
    ? `${matches.length} matching concepts`
    : `${matches.length} concepts · alphabetical order`;
  elements.conceptList.replaceChildren();

  if (!matches.length) {
    const empty = document.createElement("p");
    empty.className = "concept-empty";
    empty.textContent = "No concepts match your search.";
    elements.conceptList.append(empty);
    return;
  }

  matches.forEach((concept) => {
    const button = document.createElement("button");
    button.className = "flashcard flashcard-toggle";
    button.type = "button";
    button.dataset.conceptTitle = concept[0];
    button.setAttribute("aria-label", `Read about ${concept[0]}`);

    const copy = document.createElement("span");
    copy.className = "flashcard-copy";
    const title = document.createElement("span");
    title.className = "flashcard-title";
    title.textContent = concept[0];
    const meta = document.createElement("span");
    meta.className = "flashcard-meta";
    meta.textContent = concept[1];
    copy.append(title);
    const icon = document.createElement("span");
    icon.className = "flashcard-icon";
    icon.setAttribute("aria-hidden", "true");
    icon.textContent = "→";
    button.append(copy, meta, icon);
    elements.conceptList.append(button);
  });
}

function renderConceptDetail(concept) {
  const article = elements.conceptDetail;
  article.replaceChildren();

  const back = document.createElement("button");
  back.className = "button button-quiet concept-back";
  back.type = "button";
  back.textContent = "← Back to concepts";
  back.addEventListener("click", closeConceptDetail);

  const heading = document.createElement("header");
  heading.className = "concept-article-heading";
  const category = document.createElement("p");
  category.className = "eyebrow";
  category.textContent = concept[1];
  const title = document.createElement("h2");
  title.textContent = concept[0];
  heading.append(category, title);

  const illustration = makeConceptIllustration(concept, conceptPalettes[concept[1]]);
  illustration.classList.add("concept-detail-illustration");

  const overview = document.createElement("section");
  overview.className = "concept-article-section";
  const overviewTitle = document.createElement("h3");
  overviewTitle.textContent = "Overview";
  const description = document.createElement("p");
  description.textContent = concept[2];
  overview.append(overviewTitle, description);

  const guide = document.createElement("section");
  guide.className = "concept-article-section";
  const guideTitle = document.createElement("h3");
  guideTitle.textContent = "In the illustration";
  const guideList = document.createElement("ul");
  concept[4].forEach((label) => {
    const item = document.createElement("li");
    item.textContent = label;
    guideList.append(item);
  });
  guide.append(guideTitle, guideList);

  article.append(back, heading, illustration, overview, guide);
}

function openConceptDetail(concept) {
  selectedConcept = concept;
  renderConceptDetail(concept);
  elements.conceptBrowser.hidden = true;
  elements.conceptDetail.hidden = false;
  elements.conceptDetail.querySelector(".concept-back").focus();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function closeConceptDetail() {
  elements.conceptDetail.hidden = true;
  elements.conceptBrowser.hidden = false;
  const card = [...elements.conceptList.querySelectorAll(".flashcard-toggle")]
    .find((button) => button.dataset.conceptTitle === selectedConcept?.[0]);
  card?.focus();
}

function renderConceptCategories() {
  const categories = [...new Set(concepts.map((concept) => concept[1]))]
    .sort((left, right) => left.localeCompare(right, "en", { sensitivity: "base" }));
  if (!categories.includes(activeConceptCategory)) {
    activeConceptCategory = categories.includes("Machine Learning")
      ? "Machine Learning"
      : categories[0] || "";
  }
  elements.conceptCategories.replaceChildren();
  categories.forEach((category) => {
    const button = document.createElement("button");
    const selected = category === activeConceptCategory;
    button.className = `concept-category${selected ? " active" : ""}`;
    button.type = "button";
    button.dataset.conceptCategory = category;
    button.setAttribute("aria-pressed", String(selected));
    button.textContent = category;
    elements.conceptCategories.append(button);
  });
  renderConcepts();
}

function setConceptCategory(category) {
  if (!concepts.some((concept) => concept[1] === category)) return;
  activeConceptCategory = category;
  elements.conceptCategories.querySelectorAll("[data-concept-category]").forEach((button) => {
    const selected = button.dataset.conceptCategory === category;
    button.classList.toggle("active", selected);
    button.setAttribute("aria-pressed", String(selected));
  });
  elements.conceptDetail.hidden = true;
  elements.conceptBrowser.hidden = false;
  renderConcepts();
}

async function loadConcepts() {
  const response = await fetch("/concepts.json");
  if (!response.ok) throw new Error("Could not load the concept flashcards.");
  const data = await response.json();
  if (!Array.isArray(data) || data.some((concept) =>
    !Array.isArray(concept) || concept.length !== 5 ||
    concept.slice(0, 4).some((value) => typeof value !== "string") ||
    !Array.isArray(concept[4]) || concept[4].length !== 3,
  )) {
    throw new Error("The concept flashcard data is incomplete or invalid.");
  }
  concepts = data.slice().sort((left, right) => left[0].localeCompare(right[0], "en", { sensitivity: "base" }));
  renderConceptCategories();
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

function populateExplorerControls() {
  [elements.filterColumn, elements.chartX, elements.chartY].forEach((select) => select.replaceChildren());
  for (const column of dataset.columns) {
    [elements.filterColumn, elements.chartX, elements.chartY].forEach((select) => {
      const option = document.createElement("option");
      option.value = column;
      option.textContent = column;
      select.append(option);
    });
  }
  if (dataset.columns.length > 1) elements.chartY.selectedIndex = 1;

  const stats = summarize();
  const numericColumns = stats.columnStats.filter((column) => column.type === "Numeric").map((column) => column.name);
  elements.scoreColumn.replaceChildren();
  for (const column of numericColumns) {
    const option = document.createElement("option");
    option.value = column;
    option.textContent = column;
    elements.scoreColumn.append(option);
  }
  if (numericColumns.includes(selectedScoreColumn)) {
    elements.scoreColumn.value = selectedScoreColumn;
  } else {
    selectedScoreColumn = numericColumns[0] || "";
    elements.scoreColumn.value = selectedScoreColumn;
  }
  elements.scoreColumn.disabled = !numericColumns.length;
  elements.scoreEmpty.hidden = Boolean(numericColumns.length);

  updateFilterValueVisibility();
  if (numericColumns.length >= 2) {
    elements.chartRecommendation.textContent = "Recommended: Scatter Plot or Line Chart for numeric relationships.";
  } else if (numericColumns.length === 1) {
    elements.chartRecommendation.textContent = "Recommended: Histogram or Box Plot for numeric distribution.";
  } else {
    elements.chartRecommendation.textContent = "Recommended: Bar or Pie Chart for category frequencies.";
  }
  clearChart();
}

function clearChart() {
  elements.chartCanvas.replaceChildren();
  elements.chartStatus.textContent = "Choose columns, then draw the chart.";
}

function renderPage() {
  const rows = filteredRows || dataset.rows;
  const pageCount = Math.max(1, Math.ceil(rows.length / pageSize));
  currentPage = Math.min(currentPage, pageCount - 1);
  const start = currentPage * pageSize;
  const pageRows = rows.slice(start, start + pageSize);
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

  const visibleEnd = Math.min(start + pageRows.length, rows.length);
  elements.pageCaption.textContent = rows.length
    ? `Showing rows ${(start + 1).toLocaleString()}–${visibleEnd.toLocaleString()} of ${rows.length.toLocaleString()}${filteredRows ? " (filtered)" : ""}`
    : "No rows match the filter.";
  elements.pageIndicator.textContent = `Page ${currentPage + 1} of ${pageCount}`;
  elements.previousPage.disabled = currentPage === 0;
  elements.nextPage.disabled = currentPage >= pageCount - 1;
  renderScore();
  persistActiveDatasetState();
}

function renderScore() {
  elements.scoreSummaryGrid.replaceChildren();
  if (!dataset || !selectedScoreColumn) {
    elements.scoreSummaryGrid.hidden = true;
    elements.scoreEmpty.hidden = false;
    return;
  }
  const columnIndex = dataset.columns.indexOf(selectedScoreColumn);
  const values = (filteredRows || dataset.rows)
    .map((row) => row[columnIndex])
    .filter((value) => !isMissing(value))
    .map(Number)
    .filter(Number.isFinite);
  if (!values.length) {
    elements.scoreSummaryGrid.hidden = true;
    elements.scoreEmpty.hidden = false;
    return;
  }
  elements.scoreSummaryGrid.hidden = false;
  elements.scoreEmpty.hidden = true;
  const sum = values.reduce((total, value) => total + value, 0);
  let minimum = Infinity;
  let maximum = -Infinity;
  values.forEach((value) => {
    minimum = Math.min(minimum, value);
    maximum = Math.max(maximum, value);
  });
  const stats = [
    ["Samples", values.length],
    ["Minimum", minimum],
    ["Maximum", maximum],
    ["Average", sum / values.length],
    ["Sum", sum],
  ];
  for (const [label, value] of stats) {
    const card = document.createElement("article");
    card.className = "score-summary-card";
    const name = document.createElement("span");
    name.textContent = label;
    const number = document.createElement("strong");
    number.textContent = Number(value).toLocaleString(undefined, { maximumFractionDigits: 3 });
    card.append(name, number);
    elements.scoreSummaryGrid.append(card);
  }
}

function renderDataset(name, csv, note = "") {
  const parsed = parseCsv(csv);
  dataset = parsed;
  currentPage = 0;
  selectedTarget = "";
  selectedScoreColumn = "";
  filteredRows = null;
  elements.filterOperation.value = "all";
  elements.filterNumberValue.value = "";
  elements.filterTextValue.replaceChildren();
  sourceDatasets[activeSource] = { dataset, name, note, selectedTarget, currentPage, filteredRows };
  elements.filterResult.textContent = "";
  elements.datasetName.textContent = name;
  elements.workspace.hidden = false;
  elements.importNote.textContent = note;
  elements.importNote.hidden = !note;
  const stats = summarize();
  renderSummary(stats);
  renderQuality(stats);
  renderTargetOptions();
  populateExplorerControls();
  renderPage();
  clearNotice();
  elements.workspace.scrollIntoView({ behavior: "smooth", block: "start" });
}

function persistActiveDatasetState() {
  if (!dataset) return;
  sourceDatasets[activeSource] = {
    dataset,
    name: elements.datasetName.textContent,
    note: elements.importNote.textContent,
    selectedTarget,
    currentPage,
    filteredRows,
    filterResult: elements.filterResult.textContent,
    selectedScoreColumn,
    filterColumn: elements.filterColumn.value,
    filterOperation: elements.filterOperation.value,
    filterNumberValue: elements.filterNumberValue.value,
    filterTextValue: elements.filterTextValue.value,
  };
}

function activateDatasetSource(source) {
  persistActiveDatasetState();
  clearNotice();
  activeSource = source;
  document.querySelectorAll("[data-source]").forEach((tab) => {
    const active = tab.dataset.source === source;
    tab.classList.toggle("active", active);
    tab.setAttribute("aria-selected", String(active));
  });
  document.querySelectorAll("[data-source-panel]").forEach((panel) => {
    panel.hidden = panel.dataset.sourcePanel !== source;
  });
  const saved = sourceDatasets[source];
  if (!saved) {
    dataset = null;
    filteredRows = null;
    elements.workspace.hidden = true;
    elements.filterResult.textContent = "";
    clearChart();
    return;
  }
  dataset = saved.dataset;
  selectedTarget = saved.selectedTarget;
  selectedScoreColumn = saved.selectedScoreColumn || "";
  currentPage = saved.currentPage;
  filteredRows = saved.filteredRows;
  elements.datasetName.textContent = saved.name;
  elements.importNote.textContent = saved.note;
  elements.importNote.hidden = !saved.note;
  elements.filterResult.textContent = saved.filterResult || "";
  elements.workspace.hidden = false;
  renderSummary(summarize());
  renderQuality(summarize());
  renderTargetOptions();
  populateExplorerControls();
  if (dataset.columns.includes(saved.filterColumn)) elements.filterColumn.value = saved.filterColumn;
  elements.filterOperation.value = saved.filterOperation || "all";
  elements.filterNumberValue.value = saved.filterNumberValue || "";
  updateFilterValueVisibility();
  if (saved.filterTextValue) elements.filterTextValue.value = saved.filterTextValue;
  renderPage();
}

function enterLearningMode(type) {
  persistActiveDatasetState();
  elements.learningScreen.dataset.mode = "simulator";
  dataset = null;
  filteredRows = null;
  elements.workspace.hidden = true;
  elements.learningTitle.textContent = type;
  elements.homeScreen.hidden = true;
  elements.introductionScreen.hidden = true;
  elements.simulatorScreen.hidden = true;
  elements.learningScreen.hidden = false;
  clearNotice();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function showPage(page) {
  persistActiveDatasetState();
  dataset = null;
  filteredRows = null;
  elements.workspace.hidden = true;
  elements.fileInput.value = "";
  clearNotice();
  elements.learningScreen.hidden = true;
  elements.homeScreen.hidden = page !== "home";
  elements.introductionScreen.hidden = page !== "introduction";
  elements.simulatorScreen.hidden = page !== "simulator";
  elements.conceptDetail.hidden = true;
  elements.conceptBrowser.hidden = false;
  if (page === "data-explorer") {
    elements.learningScreen.dataset.mode = "data-explorer";
    elements.learningScreen.hidden = false;
    elements.learningTitle.textContent = "Data Explorer";
    activateDatasetSource(activeSource);
  }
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

elements.customCreate.addEventListener("click", () => {
  const columns = elements.customColumns.value.split(",").map((value) => value.trim()).filter(Boolean);
  if (!columns.length) {
    showNotice("Enter at least one feature name.", "error");
    return;
  }
  if (new Set(columns.map((value) => value.toLowerCase())).size !== columns.length) {
    showNotice("Feature names must be unique.", "error");
    return;
  }
  const csvRows = elements.customSamples.value
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean)
    .map((line) => line.split(",").map((value) => value.trim()));
  if (!csvRows.length) {
    showNotice("Add at least one sample row.", "error");
    return;
  }
  if (csvRows.some((row) => row.length !== columns.length)) {
    showNotice(`Each sample row must contain ${columns.length} comma-separated values.`, "error");
    return;
  }
  const csvEscapeRow = (row) => row.map((value) => {
    const text = String(value);
    return /[",\r\n]/.test(text) ? `"${text.replaceAll('"', '""')}"` : text;
  }).join(",");
  const csv = [csvEscapeRow(columns), ...csvRows.map(csvEscapeRow)].join("\n");
  renderDataset("Custom dataset", csv);
  showNotice("Custom dataset created successfully.", "success");
});

function updateFilterValueVisibility() {
  if (!dataset) {
    elements.filterValueLabel.hidden = true;
    return;
  }
  const columnIndex = dataset.columns.indexOf(elements.filterColumn.value);
  const values = dataset.rows.map((row) => row[columnIndex]);
  const numeric = classifyColumn(values) === "Numeric";
  const all = elements.filterOperation.value === "all";
  const numericOperations = ["greater", "less", "greater-equal", "less-equal"];

  for (const option of elements.filterOperation.options) {
    if (numericOperations.includes(option.value)) option.disabled = !numeric;
  }
  if (!numeric && numericOperations.includes(elements.filterOperation.value)) {
    elements.filterOperation.value = "equal";
  }

  elements.filterValueLabel.hidden = all;
  elements.filterNumberControls.hidden = all || !numeric;
  elements.filterTextValue.hidden = all || numeric;
  if (numeric) {
    const numbers = values.filter((value) => !isMissing(value)).map(Number).filter(Number.isFinite);
    if (numbers.length) {
      let minimum = Infinity;
      let maximum = -Infinity;
      numbers.forEach((value) => {
        minimum = Math.min(minimum, value);
        maximum = Math.max(maximum, value);
      });
      elements.filterRangeHint.textContent = `Min ${minimum.toLocaleString()} · Max ${maximum.toLocaleString()}`;
      elements.filterNumberValue.min = String(minimum);
      elements.filterNumberValue.max = String(maximum);
    } else {
      elements.filterRangeHint.textContent = "No numeric values";
      elements.filterNumberValue.removeAttribute("min");
      elements.filterNumberValue.removeAttribute("max");
    }
    return;
  }

  const selected = elements.filterTextValue.value;
  const labels = [...new Set(values.filter((value) => !isMissing(value)))].sort((a, b) => a.localeCompare(b));
  elements.filterTextValue.replaceChildren();
  const placeholder = document.createElement("option");
  placeholder.value = "";
  placeholder.textContent = labels.length ? "Select a label" : "No labels available";
  elements.filterTextValue.append(placeholder);
  for (const label of labels) {
    const option = document.createElement("option");
    option.value = label;
    option.textContent = label;
    elements.filterTextValue.append(option);
  }
  if (labels.includes(selected)) elements.filterTextValue.value = selected;
}

elements.filterOperation.addEventListener("change", updateFilterValueVisibility);
elements.filterColumn.addEventListener("change", updateFilterValueVisibility);
updateFilterValueVisibility();

function updateChartSampleInput() {
  elements.chartSampleCount.disabled = !elements.chartLimitEnabled.checked;
}

elements.chartLimitEnabled.addEventListener("change", updateChartSampleInput);
updateChartSampleInput();

document.querySelectorAll("[data-source]").forEach((tab) => {
  tab.addEventListener("click", () => activateDatasetSource(tab.dataset.source));
});

elements.applyFilter.addEventListener("click", () => {
  if (!dataset) {
    showNotice("Load a dataset before applying a filter.", "error");
    return;
  }
  const columnIndex = dataset.columns.indexOf(elements.filterColumn.value);
  const operation = elements.filterOperation.value;
  if (operation === "all") {
    filteredRows = null;
    currentPage = 0;
    elements.filterResult.textContent = "Showing all rows.";
    renderPage();
    return;
  }

  const isNumeric = classifyColumn(dataset.rows.map((row) => row[columnIndex])) === "Numeric";
  const query = isNumeric ? elements.filterNumberValue.value : elements.filterTextValue.value;
  if (query === "") {
    showNotice(isNumeric ? "Enter a number to filter by." : "Choose a label to filter by.", "error");
    return;
  }
  const threshold = isNumeric ? Number(query) : null;
  if (isNumeric && !Number.isFinite(threshold)) {
    showNotice("Enter a valid number to filter by.", "error");
    return;
  }
  filteredRows = dataset.rows.filter((row) => {
    const value = row[columnIndex];
    if (isMissing(value)) return false;
    if (!isNumeric) return operation === "equal" && value === query;
    const number = Number(value);
    if (!Number.isFinite(number)) return false;
    if (operation === "greater") return number > threshold;
    if (operation === "less") return number < threshold;
    if (operation === "greater-equal") return number >= threshold;
    if (operation === "less-equal") return number <= threshold;
    return operation === "equal" && number === threshold;
  });
  currentPage = 0;
  elements.filterResult.textContent = `${filteredRows.length.toLocaleString()} matching row${filteredRows.length === 1 ? "" : "s"}`;
  renderPage();
});

elements.clearFilter.addEventListener("click", () => {
  filteredRows = null;
  currentPage = 0;
  elements.filterOperation.value = "all";
  elements.filterNumberValue.value = "";
  elements.filterTextValue.value = "";
  updateFilterValueVisibility();
  elements.filterResult.textContent = "";
  if (dataset) renderPage();
});

elements.scoreColumn.addEventListener("change", () => {
  selectedScoreColumn = elements.scoreColumn.value;
  renderScore();
  persistActiveDatasetState();
});

function drawChartAxes(maxValue) {
  const left = 55;
  const right = 530;
  const top = 24;
  const bottom = 260;
  elements.chartCanvas.append(
    svgElement("line", { x1: left, y1: bottom, x2: right, y2: bottom, stroke: "#7f8da4", "stroke-width": 1.5 }),
    svgElement("line", { x1: left, y1: top, x2: left, y2: bottom, stroke: "#7f8da4", "stroke-width": 1.5 }),
  );
  for (let index = 0; index <= 4; index += 1) {
    const y = bottom - ((bottom - top) * index / 4);
    const value = maxValue * index / 4;
    elements.chartCanvas.append(
      svgElement("line", { x1: left, y1: y, x2: right, y2: y, stroke: "#e7ebf2", "stroke-width": 1 }),
      svgElement("text", { x: left - 8, y: y + 3, fill: "#8792a5", "text-anchor": "end", "font-size": 8, "font-family": "sans-serif" }, value.toFixed(maxValue < 10 ? 1 : 0)),
    );
  }
  return { left, right, top, bottom };
}

function drawBarChart(labels, values) {
  if (!values.length) return;
  const plot = drawChartAxes(Math.max(...values, 1));
  const width = (plot.right - plot.left) / values.length;
  values.forEach((value, index) => {
    const barWidth = Math.min(42, width * 0.68);
    const height = ((plot.bottom - plot.top) * value) / Math.max(...values, 1);
    const x = plot.left + index * width + (width - barWidth) / 2;
    elements.chartCanvas.append(
      svgElement("rect", { x, y: plot.bottom - height, width: barWidth, height, rx: 4, fill: index % 2 ? "#d15f7c" : "#5877df" }),
      svgElement("text", { x: x + barWidth / 2, y: plot.bottom + 14, fill: "#69768c", "text-anchor": "middle", "font-size": 8, "font-family": "sans-serif" }, String(labels[index]).slice(0, 10)),
    );
  });
}

elements.renderChart.addEventListener("click", () => {
  if (!dataset) {
    showNotice("Load a dataset before drawing a chart.", "error");
    return;
  }
  const availableRows = filteredRows || dataset.rows;
  const sampleLimit = Number(elements.chartSampleCount.value);
  if (elements.chartLimitEnabled.checked && (!Number.isInteger(sampleLimit) || sampleLimit < 1 || sampleLimit > 1000)) {
    elements.chartStatus.textContent = "Sample count must be an integer from 1 to 1,000.";
    return;
  }
  const rows = elements.chartLimitEnabled.checked
    ? availableRows.slice(0, sampleLimit)
    : availableRows;
  const sampleCountNote = elements.chartLimitEnabled.checked
    ? `Plotted ${rows.length.toLocaleString()} of ${availableRows.length.toLocaleString()} available rows.`
    : `Plotted all ${rows.length.toLocaleString()} available rows.`;
  const chartMessage = (message) => `${message} ${sampleCountNote}`;
  const xIndex = dataset.columns.indexOf(elements.chartX.value);
  const yIndex = dataset.columns.indexOf(elements.chartY.value);
  const chartType = elements.chartType.value;
  elements.chartCanvas.replaceChildren();

  if (!rows.length) {
    elements.chartStatus.textContent = "No rows are available for this chart.";
    return;
  }

  if (chartType === "pie") {
    const counts = new Map();
    rows.forEach((row) => {
      const label = isMissing(row[xIndex]) ? "Missing" : String(row[xIndex]);
      counts.set(label, (counts.get(label) || 0) + 1);
    });
    const entries = [...counts.entries()].sort((a, b) => b[1] - a[1]).slice(0, 8);
    const total = entries.reduce((sum, [, count]) => sum + count, 0);
    let start = -Math.PI / 2;
    const cx = 235;
    const cy = 135;
    const radius = 94;
    entries.forEach(([label, count], index) => {
      const angle = (count / total) * Math.PI * 2;
      const end = start + angle;
      const x1 = cx + radius * Math.cos(start);
      const y1 = cy + radius * Math.sin(start);
      const x2 = cx + radius * Math.cos(end);
      const y2 = cy + radius * Math.sin(end);
      const large = angle > Math.PI ? 1 : 0;
      elements.chartCanvas.append(svgElement("path", { d: `M${cx} ${cy}L${x1} ${y1}A${radius} ${radius} 0 ${large} 1 ${x2} ${y2}Z`, fill: ["#5877df", "#d15f7c", "#39a07b", "#ce963d", "#8e62bd", "#4c91c7", "#e49b55", "#718096"][index % 8], stroke: "#fff", "stroke-width": 2 }));
      start = end;
    });
    entries.forEach(([label, count], index) => {
      elements.chartCanvas.append(
        svgElement("rect", { x: 390, y: 45 + index * 24, width: 10, height: 10, rx: 2, fill: ["#5877df", "#d15f7c", "#39a07b", "#ce963d", "#8e62bd", "#4c91c7", "#e49b55", "#718096"][index % 8] }),
        svgElement("text", { x: 408, y: 54 + index * 24, fill: "#69768c", "font-size": 9, "font-family": "sans-serif" }, `${String(label).slice(0, 12)} (${count})`),
      );
    });
    elements.chartStatus.textContent = chartMessage(`Pie chart of ${elements.chartX.value} frequencies.`);
    return;
  }

  if (chartType === "histogram" || chartType === "kde") {
    const numbers = rows.map((row) => Number(row[xIndex])).filter(Number.isFinite);
    if (!numbers.length) {
      elements.chartStatus.textContent = "Choose a numeric column for this chart.";
      return;
    }
    const minimum = Math.min(...numbers);
    const maximum = Math.max(...numbers);
    const binCount = Math.min(8, Math.max(4, Math.round(Math.sqrt(numbers.length))));
    const width = maximum - minimum || 1;
    const bins = Array.from({ length: binCount }, () => 0);
    numbers.forEach((value) => bins[Math.min(binCount - 1, Math.floor(((value - minimum) / width) * binCount))] += 1);
    const plot = drawChartAxes(Math.max(...bins, 1));
    const step = (plot.right - plot.left) / binCount;
    const points = [];
    bins.forEach((count, index) => {
      const height = ((plot.bottom - plot.top) * count) / Math.max(...bins, 1);
      const x = plot.left + index * step;
      if (chartType === "histogram") {
        elements.chartCanvas.append(svgElement("rect", { x: x + 3, y: plot.bottom - height, width: step - 6, height, rx: 3, fill: "#5877df", opacity: 0.82 }));
      }
      points.push([x + step / 2, plot.bottom - height]);
    });
    if (chartType === "kde" && points.length) {
      const d = points.map(([x, y], index) => `${index ? "L" : "M"}${x} ${y}`).join(" ");
      elements.chartCanvas.append(svgElement("path", { d, fill: "none", stroke: "#d15f7c", "stroke-width": 3, "stroke-linejoin": "round" }));
    }
    elements.chartStatus.textContent = chartMessage(`${chartType === "kde" ? "Smoothed frequency curve" : "Histogram"} of ${elements.chartX.value}.`);
    return;
  }

  if (chartType === "box") {
    const numbers = rows.map((row) => Number(row[yIndex])).filter(Number.isFinite).sort((a, b) => a - b);
    if (!numbers.length) {
      elements.chartStatus.textContent = "Choose a numeric Y axis for this chart.";
      return;
    }
    const percentile = (values, fraction) => {
      const position = (values.length - 1) * fraction;
      const base = Math.floor(position);
      const remainder = position - base;
      return values[base + 1] !== undefined ? values[base] + remainder * (values[base + 1] - values[base]) : values[base];
    };
    const minimum = numbers[0];
    const q1 = percentile(numbers, 0.25);
    const median = percentile(numbers, 0.5);
    const q3 = percentile(numbers, 0.75);
    const maximum = numbers[numbers.length - 1];
    const low = minimum === maximum ? minimum - 1 : minimum;
    const span = maximum - low || 1;
    const yFor = (value) => 250 - ((value - low) / span) * 220;
    elements.chartCanvas.append(
      svgElement("line", { x1: 280, y1: yFor(minimum), x2: 280, y2: yFor(maximum), stroke: "#69768c", "stroke-width": 2 }),
      svgElement("rect", { x: 225, y: yFor(q3), width: 110, height: yFor(q1) - yFor(q3), rx: 5, fill: "#5877df", opacity: 0.25, stroke: "#5877df", "stroke-width": 2 }),
      svgElement("line", { x1: 225, y1: yFor(median), x2: 335, y2: yFor(median), stroke: "#d15f7c", "stroke-width": 3 }),
      svgElement("line", { x1: 250, y1: yFor(minimum), x2: 310, y2: yFor(minimum), stroke: "#69768c", "stroke-width": 2 }),
      svgElement("line", { x1: 250, y1: yFor(maximum), x2: 310, y2: yFor(maximum), stroke: "#69768c", "stroke-width": 2 }),
      svgElement("text", { x: 280, y: 284, fill: "#69768c", "text-anchor": "middle", "font-size": 9, "font-family": "sans-serif" }, elements.chartY.value),
    );
    elements.chartStatus.textContent = chartMessage(`Box plot of ${elements.chartY.value}: median ${median.toFixed(2)}.`);
    return;
  }

  const numericPairs = rows.map((row) => [Number(row[xIndex]), Number(row[yIndex])]).filter(([x, y]) => Number.isFinite(x) && Number.isFinite(y));
  if (chartType === "scatter" || chartType === "line" || chartType === "area" || chartType === "point") {
    if (!numericPairs.length) {
      const counts = new Map();
      rows.forEach((row) => {
        const label = isMissing(row[xIndex]) ? "Missing" : String(row[xIndex]);
        counts.set(label, (counts.get(label) || 0) + 1);
      });
      const entries = [...counts.entries()].slice(0, 12);
      drawBarChart(entries.map(([label]) => label), entries.map(([, count]) => count));
      elements.chartStatus.textContent = chartMessage(`Frequency chart of ${elements.chartX.value}.`);
      return;
    }
    numericPairs.sort((a, b) => a[0] - b[0]);
    const xValues = numericPairs.map(([x]) => x);
    const yValues = numericPairs.map(([, y]) => y);
    const xMin = Math.min(...xValues);
    const xMax = Math.max(...xValues);
    const yMin = Math.min(...yValues);
    const yMax = Math.max(...yValues);
    const xSpan = xMax - xMin || 1;
    const ySpan = yMax - yMin || 1;
    const left = 55;
    const right = 530;
    const top = 24;
    const bottom = 260;
    elements.chartCanvas.append(
      svgElement("line", { x1: left, y1: bottom, x2: right, y2: bottom, stroke: "#7f8da4", "stroke-width": 1.5 }),
      svgElement("line", { x1: left, y1: top, x2: left, y2: bottom, stroke: "#7f8da4", "stroke-width": 1.5 }),
    );
    const points = numericPairs.map(([x, y]) => [
      left + ((x - xMin) / xSpan) * (right - left),
      bottom - ((y - yMin) / ySpan) * (bottom - top),
    ]);
    if (chartType === "line" || chartType === "area" || chartType === "point") {
      const d = points.map(([x, y], index) => `${index ? "L" : "M"}${x} ${y}`).join(" ");
      if (chartType === "area") {
        elements.chartCanvas.append(svgElement("path", { d: `${d}L${points[points.length - 1][0]} ${bottom}L${points[0][0]} ${bottom}Z`, fill: "#5877df", opacity: 0.18 }));
      }
      if (chartType !== "scatter" && chartType !== "point") {
        elements.chartCanvas.append(svgElement("path", { d, fill: "none", stroke: "#5877df", "stroke-width": 3 }));
      }
    }
    points.forEach(([x, y]) => elements.chartCanvas.append(svgElement("circle", { cx: x, cy: y, r: chartType === "point" ? 5 : 4, fill: chartType === "scatter" ? "#d15f7c" : "#5877df", stroke: "#fff", "stroke-width": 1.5 })));
    elements.chartStatus.textContent = chartMessage(`${chartType === "scatter" ? "Scatter" : chartType === "point" ? "Point" : chartType === "area" ? "Area" : "Line"} plot of ${elements.chartY.value} by ${elements.chartX.value}.`);
    return;
  }

  const counts = new Map();
  rows.forEach((row) => {
    const label = isMissing(row[xIndex]) ? "Missing" : String(row[xIndex]);
    counts.set(label, (counts.get(label) || 0) + 1);
  });
  const entries = [...counts.entries()].slice(0, 12);
  drawBarChart(entries.map(([label]) => label), entries.map(([, count]) => count));
  elements.chartStatus.textContent = chartMessage(`Bar chart of ${elements.chartX.value} frequencies.`);
});

elements.previousPage.addEventListener("click", () => {
  if (currentPage > 0) {
    currentPage -= 1;
    renderPage();
  }
});

elements.nextPage.addEventListener("click", () => {
  const rows = filteredRows || dataset?.rows;
  if (dataset && rows && (currentPage + 1) * pageSize < rows.length) {
    currentPage += 1;
    renderPage();
  }
});

document.querySelectorAll("[data-learning-type]").forEach((button) => {
  button.addEventListener("click", () => enterLearningMode(button.dataset.learningType));
});

document.querySelectorAll("[data-page]").forEach((button) => {
  button.addEventListener("click", (event) => {
    event.preventDefault();
    showPage(button.dataset.page);
  });
});

elements.conceptSearch.addEventListener("input", renderConcepts);

elements.conceptCategories.addEventListener("click", (event) => {
  const button = event.target.closest("[data-concept-category]");
  if (button) setConceptCategory(button.dataset.conceptCategory);
});

elements.conceptList.addEventListener("click", (event) => {
  const button = event.target.closest(".flashcard-toggle");
  if (!button) return;
  const concept = concepts.find((item) => item[0] === button.dataset.conceptTitle);
  if (concept) openConceptDetail(concept);
});

elements.backToMenu.addEventListener("click", () => showPage("simulator"));

document.querySelector("#clear-dataset").addEventListener("click", () => {
  sourceDatasets[activeSource] = null;
  dataset = null;
  elements.workspace.hidden = true;
  elements.fileInput.value = "";
  clearNotice();
  document.querySelector(`[data-source="${activeSource}"]`).focus();
});

activateDatasetSource("custom");
loadSamples().catch((error) => showNotice(error.message, "error"));
loadConcepts().catch((error) => {
  elements.conceptStatus.textContent = error.message;
});
