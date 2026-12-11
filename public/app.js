const pageSize = 10;
const missingMarkers = new Set(["", "na", "n/a", "null", "none", "nan", "undefined"]);

const categoryPlaygrounds = {
  "deep-learning-playground": {
    title: "Deep Learning Playground",
    category: "DEEP LEARNING",
    description: "Train neural networks, recurrent networks, and convolutional networks with interactive visualizers.",
    pages: ["neural-network", "rnn", "cnn"],
  },
  "computer-vision-playground": {
    title: "Computer Vision Playground",
    category: "COMPUTER VISION",
    description: "See how models detect features, cluster pixels, and classify images.",
    pages: ["cnn", "kmeans", "data-visualization"],
  },
  "nlp-playground": {
    title: "NLP Playground",
    category: "NATURAL LANGUAGE PROCESSING",
    description: "Tokenize text and explore language models, classifiers, and word patterns.",
    pages: ["naive-bayes", "rnn", "logistic-regression"],
  },
  "ai-playground": {
    title: "AI Playground",
    category: "ARTIFICIAL INTELLIGENCE",
    description: "Experiment with search algorithms, game-playing agents, and reasoning strategies.",
    pages: ["8-puzzle", "maze-solver", "tictactoe", "graph-theory", "reinforcement-learning"],
  },
};

const standalonePlaygrounds = {
  "decision-tree": {
    title: "Decision Tree",
    category: "DECISION TREE",
    description: "Build classification and regression trees from editable records.",
    src: "/playgrounds/4.html",
  },
  "random-forest": {
    title: "Random Forest",
    category: "ENSEMBLE LEARNING",
    description: "Ensemble of decision trees trained with bagging.",
    src: "/playgrounds/random-forest.html",
  },
  "gradient-boosting": {
    title: "Gradient Boosting",
    category: "ENSEMBLE LEARNING",
    description: "Boosted ensemble of shallow decision trees.",
    src: "/playgrounds/gradient-boosting.html",
  },
  "graph-theory": {
    title: "Graph Theory",
    category: "GRAPH THEORY",
    description: "Create graphs and explore traversal, paths, and other algorithms.",
    src: "/playgrounds/5.html",
  },
  kmeans: {
    title: "KMeans",
    category: "CLUSTERING",
    description: "Explore how K-means assigns data points to clusters.",
    src: "/playgrounds/6.html",
  },
  knn: {
    title: "KNN",
    category: "NEAREST NEIGHBORS",
    description: "Explore nearest-neighbor classification and regression.",
    src: "/playgrounds/7.html",
  },
  "linear-regression": {
    title: "Linear Regression",
    category: "REGRESSION",
    description: "Fit and inspect a regression model with editable data.",
    src: "/playgrounds/8.html",
  },
  "logistic-regression": {
    title: "Logistic and Softmax Regression",
    category: "STATISTICAL LEARNING",
    description: "Explore binary and multiclass classification with two regression models.",
    src: "/playgrounds/9.html",
  },
  "maze-solver": {
    title: "Maze Solver",
    category: "SEARCH ALGORITHMS",
    description: "Compare search algorithms and heuristics on a maze.",
    src: "/playgrounds/10.html",
  },
  "naive-bayes": {
    title: "Naive Bayes",
    category: "NAIVE BAYES",
    description: "Explore Multinomial, Gaussian, and Bernoulli Naive Bayes.",
    src: "/playgrounds/11.html",
  },
  svm: {
    title: "SVM",
    category: "STATISTICAL LEARNING",
    description: "Explore support vectors, margins, and classification boundaries.",
    src: "/playgrounds/13.html",
  },
  tictactoe: {
    title: "TicTacToe Strategy Lab",
    category: "GAME THEORY",
    description: "Explore Minimax and alpha-beta pruning through a game.",
    src: "/playgrounds/14.html",
  },
  trees: {
    title: "Trees",
    category: "DATA STRUCTURES",
    description: "Build and explore binary trees, BSTs, AVL trees, and heaps.",
    src: "/playgrounds/15.html",
  },
  "neural-network": {
    title: "Neural Networks",
    category: "NEURAL NETWORKS",
    description: "Explore neural network training with an interactive visualizer.",
    src: "/playgrounds/16.html",
  },
  rnn: {
    title: "RNN",
    category: "DEEP LEARNING",
    description: "Forecast daily store sales with a recurrent neural network.",
    src: "/playgrounds/20.html",
  },
  cnn: {
    title: "CNN",
    category: "DEEP LEARNING",
    description: "Train a convolutional network and recognise handwritten digits.",
    src: "/playgrounds/19.html",
  },
  "reinforcement-learning": {
    title: "Reinforcement Learning",
    category: "REINFORCEMENT LEARNING",
    description: "Train and compare agents as they learn to navigate a customizable maze.",
    src: "/playgrounds/21.html",
  },
};

const elements = {
  homeScreen: document.querySelector("#home-screen"),
  introductionScreen: document.querySelector("#introduction-screen"),
  simulatorScreen: document.querySelector("#simulator-screen"),
  dataStructuresScreen: document.querySelector("#data-structures-screen"),
  dataVisualizationScreen: document.querySelector("#data-visualization-screen"),
  sortingAlgorithmsScreen: document.querySelector("#sorting-algorithms-screen"),
  eightPuzzleScreen: document.querySelector("#eight-puzzle-screen"),
  standalonePlaygroundScreen: document.querySelector("#standalone-playground-screen"),
  standalonePlaygroundCategory: document.querySelector("#standalone-playground-category"),
  standalonePlaygroundTitle: document.querySelector("#standalone-playground-title"),
  standalonePlaygroundDescription: document.querySelector("#standalone-playground-description"),
  standalonePlaygroundFrame: document.querySelector("#standalone-playground-frame"),
  learningScreen: document.querySelector("#learning-screen"),
  learningTitle: document.querySelector("#learning-title"),
  backToMenu: document.querySelector("#back-to-menu"),
  dataStructuresFrame: document.querySelector("#data-structures-frame"),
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
  mlScreen: document.querySelector("#ml-playground-screen"),
  mlBackToMenu: document.querySelector("#ml-back-to-menu"),
  mlDatasetSource: document.querySelector("#ml-dataset-source"),
  mlSampleSelect: document.querySelector("#ml-sample-select"),
  mlSampleSelectWrap: document.querySelector("#ml-sample-select-wrap"),
  mlUploadWrap: document.querySelector("#ml-upload-wrap"),
  mlCustomWrap: document.querySelector("#ml-custom-wrap"),
  mlFileInput: document.querySelector("#ml-file-input"),
  mlCustomColumns: document.querySelector("#ml-custom-columns"),
  mlCustomSamples: document.querySelector("#ml-custom-samples"),
  mlCustomCreate: document.querySelector("#ml-custom-create"),
  mlDatasetName: document.querySelector("#ml-dataset-name"),
  mlDatasetDesc: document.querySelector("#ml-dataset-desc"),
  mlTaskHint: document.querySelector("#ml-task-hint"),
  mlTargetSelect: document.querySelector("#ml-target-select"),
  mlTargetField: document.querySelector("#ml-target-field"),
  mlTestSizeField: document.querySelector("#ml-test-size-field"),
  mlClustersField: document.querySelector("#ml-clusters-field"),
  mlClustersInput: document.querySelector("#ml-clusters-input"),
  mlDbscanFields: document.querySelector("#ml-dbscan-fields"),
  mlEpsInput: document.querySelector("#ml-eps-input"),
  mlMinSamplesInput: document.querySelector("#ml-min-samples-input"),
  mlAlgoDetails: document.querySelector("#ml-algo-details"),
  mlTestSize: document.querySelector("#ml-test-size"),
  mlUnsupervisedHint: document.querySelector("#ml-unsupervised-hint"),
  mlAlgorithmSelect: document.querySelector("#ml-algorithm-select"),
  mlAlgorithmDesc: document.querySelector("#ml-algorithm-desc"),
  mlHyperparams: document.querySelector("#ml-hyperparams"),
  mlDataHead: document.querySelector("#ml-data-head"),
  mlDataBody: document.querySelector("#ml-data-body"),
  mlDataMeta: document.querySelector("#ml-data-meta"),
  mlDataCaption: document.querySelector("#ml-data-caption"),
  mlDataPageIndicator: document.querySelector("#ml-data-page-indicator"),
  mlDataPrev: document.querySelector("#ml-data-prev"),
  mlDataNext: document.querySelector("#ml-data-next"),
  mlTrainNotice: document.querySelector("#ml-train-notice"),
  mlTrainButton: document.querySelector("#ml-train-button"),
  mlResultsWrap: document.querySelector("#ml-results-wrap"),
  mlMetricsGrid: document.querySelector("#ml-metrics-grid"),
  mlFeatureImportanceWrap: document.querySelector("#ml-feature-importance-wrap"),
  mlFeatureImportance: document.querySelector("#ml-feature-importance"),
  mlPredictionsWrap: document.querySelector("#ml-predictions-wrap"),
  mlPredictions: document.querySelector("#ml-predictions"),
  mlPredictWrap: document.querySelector("#ml-predict-wrap"),
  mlPredictForm: document.querySelector("#ml-predict-form"),
  mlPredictButton: document.querySelector("#ml-predict-button"),
  mlPredictResult: document.querySelector("#ml-predict-result"),
  mlVizCanvas: document.querySelector("#ml-viz-canvas"),
  mlVizTitle: document.querySelector("#ml-viz-title"),
  mlVizCaption: document.querySelector("#ml-viz-caption"),
  mlVizLegend: document.querySelector("#ml-viz-legend"),
};

let dataset = null;
let currentPage = 0;
let selectedTarget = "";
let selectedScoreColumn = "";
let concepts = [];
let filteredRows = null;
let mlDataset = null;
let mlDatasetName = "";
let mlAlgorithm = null;
let mlModelId = null;
let mlResults = null;
let mlSelectedAlgorithm = null;
let mlListenersSetup = false;
let mlTask = "classification";
let mlDataPage = 0;
let mlCatalog = [];
let mlAlgorithms = {};
const ML_PAGE_SIZE = 10;
const ML_TASK_HINTS = {
  classification: "Predict a class label. Datasets: Iris, Wine, Breast Cancer. Models: logistic & softmax regression, decision tree, random forest, gradient boosting, KNN, Naive Bayes, SVM, neural network.",
  regression: "Predict a continuous number. Datasets: Height & Weight, House Prices, Diabetes. Models: linear regression, decision tree, random forest, gradient boosting, KNN, SVR, neural network.",
  clustering: "Group similar samples together (no target) and see how unseen test samples are assigned. Dataset: Customer Segmentation. Models: K-Means, DBSCAN, Agglomerative, Gaussian Mixture.",
};
const ML_MODELS_BY_TASK = {
  classification: ["logistic-regression", "softmax-regression", "decision-tree", "random-forest", "gradient-boosting", "knn", "naive-bayes", "svm", "neural-network"],
  regression: ["linear-regression", "decision-tree-reg", "random-forest-reg", "gradient-boosting-reg", "knn-reg", "svm-reg", "neural-network-reg"],
  clustering: ["kmeans", "dbscan", "agglomerative", "gaussian-mixture"],
};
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

  const title = concept[0];
  const label = (x, y, text, size = 9, fill = colors.ink) => {
    svg.append(svgElement("text", {
      x, y, fill, "text-anchor": "middle", "font-size": size,
      "font-family": "sans-serif", "font-weight": 700,
    }, text));
  };
  const line = (x1, y1, x2, y2, stroke = colors.line, width = 2, dash = "") => {
    svg.append(svgElement("line", {
      x1, y1, x2, y2, stroke, "stroke-width": width,
      "stroke-linecap": "round", ...(dash ? { "stroke-dasharray": dash } : {}),
    }));
  };
  const circleNode = (x, y, text, fill = "#fff", radius = 17) => {
    svg.append(
      svgElement("circle", { cx: x, cy: y, r: radius, fill, stroke: colors.accent, "stroke-width": 2 }),
      svgElement("text", {
        x, y: y + 4, fill: colors.ink, "text-anchor": "middle", "font-size": 10,
        "font-family": "sans-serif", "font-weight": 800,
      }, text),
    );
  };

  if (title === "Heuristic Functions") {
    label(280, 19, "8-PUZZLE · ESTIMATE HOW FAR A BOARD IS FROM THE GOAL", 8);
    const drawPuzzle = (x, y, tiles, caption) => {
      label(x + 42, y - 9, caption, 8);
      tiles.forEach((tile, index) => {
        const row = Math.floor(index / 3);
        const column = index % 3;
        const tileX = x + column * 29;
        const tileY = y + row * 29;
        svg.append(svgElement("rect", {
          x: tileX, y: tileY, width: 26, height: 26, rx: 4,
          fill: tile ? colors.fill : "#fff",
          stroke: colors.line,
          "stroke-width": 1.5,
        }));
        if (tile) label(tileX + 13, tileY + 17, tile, 9);
      });
    };
    drawPuzzle(50, 55, [1, 2, 3, 4, 5, 6, 0, 7, 8], "CURRENT BOARD");
    drawPuzzle(426, 55, [1, 2, 3, 4, 5, 6, 7, 8, 0], "GOAL BOARD");
    line(143, 98, 201, 98, colors.accent, 2.2);
    line(359, 98, 418, 98, colors.accent, 2.2);
    svg.append(svgElement("path", {
      d: "M193 91l8 7-8 7m218-14 8 7-8 7",
      fill: "none",
      stroke: colors.accent,
      "stroke-width": 2.2,
      "stroke-linecap": "round",
      "stroke-linejoin": "round",
    }));
    drawDiagramNode(svg, 207, 72, 146, 52, "h(n) = 2", colors, { fill: "#fff", fontSize: 12 });
    label(280, 158, "MANHATTAN DISTANCE SUMS EACH TILE'S STEPS TO ITS GOAL", 7);
    label(280, 175, "A* USES THE ESTIMATE TO PRIORITIZE PROMISING BOARDS", 7, "#405fc8");
    return svg;
  }

  if (title === "API (Application Programming Interface)") {
    label(280, 19, "A CONTRACT DEFINES REQUESTS AND RESPONSES", 9);
    drawDiagramNode(svg, 30, 66, 112, 52, "CLIENT", colors, { fontSize: 9 });
    drawDiagramNode(svg, 218, 66, 124, 52, "HTTP API", colors, { fill: colors.fill, fontSize: 9 });
    drawDiagramNode(svg, 418, 66, 112, 52, "SERVICE", colors, { fontSize: 9 });
    line(144, 81, 212, 81, colors.accent, 2.4);
    line(348, 81, 412, 81, colors.accent, 2.4);
    line(412, 104, 348, 104, "#39a07b", 1.8);
    line(212, 104, 144, 104, "#39a07b", 1.8);
    label(178, 70, "GET /", 7);
    label(178, 121, "JSON", 7, "#287858");
    label(280, 160, "METHOD · PATH · STATUS · RESPONSE BODY", 8);
    return svg;
  }

  if (title === "Backend Development") {
    label(280, 19, "SERVER-SIDE LOGIC CONNECTS APIS TO PERSISTENT DATA", 8);
    drawDiagramNode(svg, 28, 62, 122, 54, "HTTP ROUTES", colors, { fontSize: 9 });
    drawDiagramNode(svg, 218, 62, 122, 54, "BUSINESS\nLOGIC", colors, { fill: colors.fill, fontSize: 8 });
    svg.append(
      svgElement("ellipse", { cx: 454, cy: 68, rx: 66, ry: 13, fill: "#fff", stroke: colors.line, "stroke-width": 2 }),
      svgElement("path", { d: "M388 68v48c0 8 30 14 66 14s66-6 66-14V68M388 92c0 8 30 14 66 14s66-6 66-14", fill: "none", stroke: colors.line, "stroke-width": 2 }),
      svgElement("text", { x: 454, y: 98, fill: colors.ink, "text-anchor": "middle", "font-size": 9, "font-family": "sans-serif", "font-weight": 700 }, "DATABASE"),
    );
    line(152, 89, 211, 89, colors.accent, 2.5);
    line(344, 89, 376, 89, colors.accent, 2.5);
    label(280, 166, "VALIDATE · AUTHORIZE · TRANSACT · PERSIST", 8);
    return svg;
  }

  if (title === "Data Analytics") {
    label(280, 19, "TURN OBSERVATIONS INTO EVIDENCE FOR A DECISION", 9);
    svg.append(
      svgElement("path", { d: "M50 145V43M50 145H240", fill: "none", stroke: colors.ink, "stroke-width": 1.5 }),
      svgElement("circle", { cx: 104, cy: 102, r: 5, fill: colors.accent }),
      svgElement("circle", { cx: 144, cy: 79, r: 5, fill: colors.accent }),
      svgElement("circle", { cx: 193, cy: 112, r: 5, fill: colors.accent }),
      svgElement("circle", { cx: 211, cy: 58, r: 5, fill: colors.accent }),
      svgElement("circle", { cx: 281, cy: 89, r: 31, fill: "#fff", stroke: colors.accent, "stroke-width": 4 }),
      svgElement("line", { x1: 304, y1: 112, x2: 327, y2: 135, stroke: colors.accent, "stroke-width": 7, "stroke-linecap": "round" }),
    );
    drawDiagramNode(svg, 370, 51, 154, 38, "PATTERN FOUND", colors, { fill: colors.fill, fontSize: 8 });
    drawDiagramNode(svg, 370, 102, 154, 38, "DECISION + CAVEATS", colors, { fontSize: 8 });
    line(323, 79, 363, 70, colors.line, 1.5);
    line(323, 102, 363, 120, colors.line, 1.5);
    label(145, 164, "DATA", 8);
    label(280, 163, "EXPLORE", 8);
    return svg;
  }

  if (title === "Exploratory Data Analysis (EDA)") {
    label(280, 19, "FROM RAW RECORDS TO ACTIONABLE INSIGHTS", 9);
    const stages = [
      { x: 7, title: "COLLECTION", detail: "source data" },
      { x: 100, title: "CLEANING", detail: "missing values" },
      { x: 193, title: "VISUALIZATION", detail: "patterns + trends" },
      { x: 286, title: "TRANSFORMATION", detail: "normalize · encode" },
      { x: 379, title: "MODEL TRAINING", detail: "fit + evaluate" },
      { x: 472, title: "INSIGHTS", detail: "interpret results" },
    ];
    stages.forEach(({ x, title, detail }) => {
      drawDiagramNode(svg, x, 50, 81, 52, title, colors, { fill: colors.fill, fontSize: 7 });
      label(x + 40, 120, detail, 6);
    });
    for (let index = 0; index < stages.length - 1; index += 1) {
      const x = stages[index].x + 83;
      line(x, 76, x + 7, 76, colors.accent, 2);
      svg.append(svgElement("path", {
        d: `M${x + 3} 72l4 4-4 4`,
        fill: "none",
        stroke: colors.accent,
        "stroke-width": 1.8,
        "stroke-linecap": "round",
        "stroke-linejoin": "round",
      }));
    }
    label(326, 134, "REVIEW OUTLIERS", 6);
    label(280, 168, "EDA IS ITERATIVE: LET EVIDENCE GUIDE THE NEXT QUESTION", 7);
    return svg;
  }

  if (title === "Programming Languages") {
    label(280, 19, "LOW-LEVEL TO HIGH-LEVEL LANGUAGE HIERARCHY", 9);
    line(70, 158, 70, 43, colors.accent, 2.3);
    svg.append(svgElement("path", {
      d: "M64 51l6-8 6 8",
      fill: "none",
      stroke: colors.accent,
      "stroke-width": 2.3,
      "stroke-linecap": "round",
      "stroke-linejoin": "round",
    }));
    label(70, 36, "HIGH", 7, "#287858");
    label(70, 174, "LOW", 7);
    const levels = [
      { y: 39, level: "HIGH-LEVEL", examples: "Python · Java · JavaScript" },
      { y: 72, level: "SYSTEMS", examples: "C · systems programming" },
      { y: 105, level: "LOW-LEVEL", examples: "Assembly · mnemonic instructions" },
      { y: 138, level: "MACHINE-LEVEL", examples: "Machine code · binary instructions" },
    ];
    levels.forEach(({ y, level, examples }, index) => {
      svg.append(svgElement("rect", {
        x: 121, y, width: 410, height: 27, rx: 7,
        fill: index === 0 ? colors.fill : "#fff",
        stroke: colors.line,
        "stroke-width": 1.5,
      }));
      svg.append(
        svgElement("text", {
          x: 137, y: y + 17, fill: colors.ink, "font-size": 8,
          "font-family": "sans-serif", "font-weight": 800,
        }, level),
        svgElement("text", {
          x: 270, y: y + 17, fill: colors.ink, "font-size": 9,
          "font-family": "sans-serif", "font-weight": 600,
        }, examples),
      );
    });
    label(326, 180, "ABSTRACTION GENERALLY INCREASES TOWARD THE TOP", 7);
    return svg;
  }

  if (title === "Feature Engineering") {
    label(280, 19, "DOMAIN KNOWLEDGE TURNS RAW FIELDS INTO SIGNAL", 9);
    drawDiagramNode(svg, 29, 66, 136, 58, "DATE\n2026-12-01", colors, { fontSize: 9 });
    drawDiagramNode(svg, 210, 66, 136, 58, "CALENDAR\nTRANSFORM", colors, { fill: colors.fill, fontSize: 9 });
    line(170, 95, 204, 95, colors.accent, 2.5);
    [["WEEKDAY", 385, 58], ["IS_WEEKEND", 385, 96], ["MONTH", 385, 134]].forEach(([name, x, y]) => {
      drawDiagramNode(svg, x, y, 142, 28, name, colors, { fontSize: 8, radius: 6 });
      line(348, 95, 379, y + 14, colors.line, 1.5);
    });
    label(280, 173, "FIT TRANSFORMS ON TRAINING DATA ONLY", 8);
    return svg;
  }

  if (title === "Frontend Development") {
    label(280, 19, "BROWSER UI IS BUILT FROM STRUCTURE, STYLE, AND BEHAVIOR", 8);
    svg.append(
      svgElement("rect", { x: 38, y: 42, width: 276, height: 119, rx: 9, fill: "#fff", stroke: colors.line, "stroke-width": 2 }),
      svgElement("rect", { x: 38, y: 42, width: 276, height: 22, rx: 8, fill: colors.fill, stroke: colors.line, "stroke-width": 1 }),
      svgElement("circle", { cx: 53, cy: 53, r: 3, fill: "#d15f7c" }),
      svgElement("circle", { cx: 64, cy: 53, r: 3, fill: "#ce963d" }),
      svgElement("circle", { cx: 75, cy: 53, r: 3, fill: "#39a07b" }),
      svgElement("rect", { x: 55, y: 81, width: 78, height: 55, rx: 5, fill: colors.fill }),
      svgElement("line", { x1: 148, y1: 86, x2: 280, y2: 86, stroke: colors.line, "stroke-width": 5, "stroke-linecap": "round" }),
      svgElement("line", { x1: 148, y1: 102, x2: 258, y2: 102, stroke: colors.line, "stroke-width": 4, "stroke-linecap": "round" }),
      svgElement("rect", { x: 148, y: 116, width: 63, height: 22, rx: 5, fill: colors.accent }),
    );
    drawDiagramNode(svg, 363, 51, 160, 32, "HTML · STRUCTURE", colors, { fontSize: 8 });
    drawDiagramNode(svg, 363, 91, 160, 32, "CSS · PRESENTATION", colors, { fill: colors.fill, fontSize: 8 });
    drawDiagramNode(svg, 363, 131, 160, 32, "JS · INTERACTION", colors, { fontSize: 8 });
    label(176, 176, "RESPONSIVE BROWSER INTERFACE", 8);
    return svg;
  }

  if (title === "Imputation Methods") {
    label(280, 19, "ESTIMATE MISSING VALUES FROM TRAINING DATA", 9);
    const tableX = 44, tableY = 48, cellW = 90, cellH = 29;
    [["AGE", "INCOME", "SCORE"], ["21", "—", "82"], ["—", "54k", "77"], ["24", "61k", "—"]].forEach((row, rowIndex) => {
      row.forEach((value, columnIndex) => {
        const x = tableX + columnIndex * cellW;
        const y = tableY + rowIndex * cellH;
        const missing = value === "—";
        svg.append(svgElement("rect", { x, y, width: cellW - 4, height: cellH - 3, rx: 4, fill: missing ? "#ffe8ed" : rowIndex === 0 ? colors.fill : "#fff", stroke: missing ? "#d15f7c" : colors.line, "stroke-width": 1 }));
        label(x + (cellW - 4) / 2, y + 18, value, 9, missing ? "#a3455c" : colors.ink);
      });
    });
    drawDiagramNode(svg, 354, 65, 162, 46, "FIT MEDIAN", colors, { fill: colors.fill, fontSize: 9 });
    line(320, 95, 347, 88, colors.accent, 2.2);
    drawDiagramNode(svg, 354, 122, 162, 36, "FILL MISSING CELL", colors, { fontSize: 8 });
    line(435, 113, 435, 116, colors.accent, 1.7);
    label(280, 177, "LEARN IMPUTATION VALUES WITHOUT DATA LEAKAGE", 7);
    return svg;
  }

  if (title === "Web Development (Frontend, Backend, APIs)") {
    label(280, 19, "A WEB REQUEST TRAVELS THROUGH THE APP STACK", 9);
    drawDiagramNode(svg, 27, 62, 112, 52, "BROWSER UI", colors, { fontSize: 8 });
    drawDiagramNode(svg, 222, 62, 112, 52, "HTTP API", colors, { fill: colors.fill, fontSize: 9 });
    drawDiagramNode(svg, 421, 62, 112, 52, "DATABASE", colors, { fontSize: 8 });
    line(141, 80, 215, 80, colors.accent, 2.3);
    line(336, 80, 414, 80, colors.accent, 2.3);
    line(414, 102, 336, 102, "#39a07b", 1.7);
    line(215, 102, 141, 102, "#39a07b", 1.7);
    label(280, 151, "REQUEST → SERVICE → QUERY", 8);
    label(280, 166, "RESPONSE RETURNS TO THE CLIENT", 8, "#287858");
    return svg;
  }

  if (title === "ASR (Speech Recognition)") {
    label(280, 19, "SPEECH RECOGNITION MAPS SOUND TO WORDS", 9);
    svg.append(svgElement("path", { d: "M35 90l12-10 12 28 12-50 12 67 12-44 12 18 12-36 12 49 12-32 12 17 12-25 12 36 12-19", fill: "none", stroke: colors.accent, "stroke-width": 2.5, "stroke-linejoin": "round" }));
    label(126, 144, "AUDIO WAVE", 8);
    svg.append(svgElement("rect", { x: 195, y: 48, width: 84, height: 82, rx: 5, fill: "#fff", stroke: colors.line, "stroke-width": 1.5 }));
    for (let column = 0; column < 6; column += 1) {
      for (let row = 0; row < 7; row += 1) {
        const energy = (column * 2 + row) % 4;
        svg.append(svgElement("rect", { x: 202 + column * 11, y: 55 + row * 10, width: 8, height: 7, rx: 1, fill: energy > 1 ? colors.accent : colors.fill }));
      }
    }
    label(237, 144, "ACOUSTIC FEATURES", 7);
    drawDiagramNode(svg, 343, 64, 190, 50, "“TURN LEFT”", colors, { fill: colors.fill, fontSize: 10 });
    line(283, 90, 336, 90, colors.accent, 2.4);
    label(438, 143, "TRANSCRIPT", 8);
    return svg;
  }

  if (title === "Hidden Markov Models") {
    label(280, 19, "HIDDEN STATES TRANSITION AND EMIT OBSERVATIONS", 8);
    const states = [{ x: 95, state: "RAIN" }, { x: 280, state: "CLOUD" }, { x: 465, state: "SUN" }];
    line(115, 77, 255, 77, colors.accent, 2);
    line(305, 77, 445, 77, colors.accent, 2);
    svg.append(svgElement("path", { d: "M253 67l9 10-9 10M443 67l9 10-9 10M120 59C160 23 215 23 255 59", fill: "none", stroke: colors.line, "stroke-width": 1.6 }));
    states.forEach(({ x, state }, index) => {
      circleNode(x, 77, state, index === 1 ? colors.fill : "#fff", 28);
      label(x, 128, ["umbrella", "coat", "sunglasses"][index], 8);
      line(x, 107, x, 114, colors.line, 1.5);
      svg.append(svgElement("circle", { cx: x, cy: 142, r: 5, fill: colors.accent }));
    });
    label(280, 174, "UNOBSERVED WEATHER STATE → VISIBLE ACTIVITY", 8);
    return svg;
  }

  if (title === "LLMs (Large Language Models)") {
    label(280, 19, "PREDICT A DISTRIBUTION FOR THE NEXT TOKEN", 9);
    ["The", "model", "learns"].forEach((token, index) => drawDiagramNode(svg, 30 + index * 75, 69, 66, 34, token, colors, { fill: index === 2 ? colors.fill : "#fff", fontSize: 8, radius: 6 }));
    svg.append(svgElement("path", { d: "M256 86h32m-8-7 8 7-8 7", fill: "none", stroke: colors.accent, "stroke-width": 2.3 }));
    drawDiagramNode(svg, 294, 62, 94, 48, "CONTEXT\nMODEL", colors, { fill: colors.fill, fontSize: 8 });
    const candidates = [["data", 0.62], ["patterns", 0.25], ["fast", 0.13]];
    candidates.forEach(([word, score], index) => {
      const y = 52 + index * 40;
      drawDiagramNode(svg, 411, y, 82, 27, word, colors, { fontSize: 8, radius: 5 });
      svg.append(svgElement("rect", { x: 500, y: y + 7, width: 42, height: 10, rx: 4, fill: "#fff", stroke: colors.line, "stroke-width": 1 }));
      svg.append(svgElement("rect", { x: 500, y: y + 7, width: 42 * score, height: 10, rx: 4, fill: index === 0 ? colors.accent : colors.line }));
    });
    label(280, 160, "CONTEXT WINDOW", 7);
    label(475, 178, "LIKELIHOOD", 7);
    return svg;
  }

  if (title === "Seq2Seq (Sequence-to-Sequence)") {
    label(280, 19, "ENCODER COMPRESSES INPUT FOR THE DECODER", 9);
    ["I", "like", "tea"].forEach((word, index) => drawDiagramNode(svg, 25 + index * 55, 62, 49, 30, word, colors, { fontSize: 8, radius: 5 }));
    drawDiagramNode(svg, 55, 112, 145, 42, "ENCODER", colors, { fill: colors.fill, fontSize: 9 });
    line(202, 133, 248, 133, colors.accent, 2.3);
    circleNode(280, 133, "c", "#fff", 19);
    drawDiagramNode(svg, 360, 112, 145, 42, "DECODER", colors, { fill: colors.fill, fontSize: 9 });
    line(307, 133, 352, 133, colors.accent, 2.3);
    ["J’aime", "le", "thé"].forEach((word, index) => drawDiagramNode(svg, 350 + index * 62, 62, 56, 30, word, colors, { fontSize: 7, radius: 5 }));
    svg.append(svgElement("path", { d: "M125 97C190 42 365 42 432 97", fill: "none", stroke: "#39a07b", "stroke-width": 1.7, "stroke-dasharray": "4 3" }));
    label(280, 170, "SOURCE SEQUENCE → CONTEXT → TARGET SEQUENCE", 8);
    return svg;
  }

  if (title === "TTS (Text-to-Speech)") {
    label(280, 19, "SYNTHESIZE SPEECH FROM WRITTEN TEXT", 9);
    drawDiagramNode(svg, 27, 64, 112, 47, "“HELLO”", colors, { fontSize: 10 });
    drawDiagramNode(svg, 192, 64, 112, 47, "h · ə · l · oʊ", colors, { fill: colors.fill, fontSize: 8 });
    line(143, 87, 185, 87, colors.accent, 2.4);
    drawDiagramNode(svg, 357, 64, 112, 47, "SPEECH", colors, { fontSize: 9 });
    line(308, 87, 350, 87, colors.accent, 2.4);
    const wave = Array.from({ length: 17 }, (_, index) => `${45 + index * 29},${142 + Math.sin(index * 1.7) * (index % 3 === 0 ? 18 : 8)}`).join(" ");
    svg.append(svgElement("polyline", { points: wave, fill: "none", stroke: colors.accent, "stroke-width": 2.5, "stroke-linecap": "round", "stroke-linejoin": "round" }));
    label(280, 177, "PHONEMES → ACOUSTIC FEATURES → WAVEFORM", 8);
    return svg;
  }

  if (title === "Autoencoders") {
    label(280, 19, "BOTTLENECK LEARNS A COMPACT CODE FOR RECONSTRUCTION", 8);
    const layers = [
      { x: 70, count: 4 }, { x: 180, count: 3 }, { x: 280, count: 2 }, { x: 380, count: 3 }, { x: 490, count: 4 },
    ];
    layers.slice(0, -1).forEach((layer, layerIndex) => {
      const next = layers[layerIndex + 1];
      for (let i = 0; i < layer.count; i += 1) {
        for (let j = 0; j < next.count; j += 1) {
          const y1 = 59 + i * (70 / (layer.count - 1));
          const y2 = 59 + j * (70 / (next.count - 1));
          line(layer.x, y1, next.x, y2, colors.line, 1);
        }
      }
    });
    layers.forEach(({ x, count }, layerIndex) => {
      for (let index = 0; index < count; index += 1) {
        const y = 59 + index * (70 / (count - 1));
        svg.append(svgElement("circle", { cx: x, cy: y, r: 7, fill: layerIndex === 2 ? colors.accent : "#fff", stroke: colors.accent, "stroke-width": 1.5 }));
      }
    });
    label(70, 153, "INPUT", 7);
    label(280, 153, "LATENT CODE", 7);
    label(490, 153, "REBUILD", 7);
    label(280, 176, "ENCODER → BOTTLENECK → DECODER", 8);
    return svg;
  }

  if (title === "Dimensionality Reduction") {
    label(280, 19, "PROJECT MANY FEATURES INTO A COMPACT SPACE", 9);
    svg.append(svgElement("rect", { x: 25, y: 42, width: 208, height: 112, rx: 8, fill: "#fff", stroke: colors.line, "stroke-width": 1.5 }));
    [[55,70],[85,61],[112,96],[146,76],[178,121],[205,91],[73,131],[132,54],[189,57],[158,108]].forEach(([x, y], index) => {
      svg.append(svgElement("circle", { cx: x, cy: y, r: 4, fill: index % 2 ? colors.line : colors.accent }));
    });
    label(128, 147, "HIGH-DIMENSIONAL FEATURES", 7);
    line(240, 98, 287, 98, colors.accent, 2.5);
    svg.append(svgElement("path", { d: "M318 139V51m0 88h208", fill: "none", stroke: colors.ink, "stroke-width": 1.2 }));
    [[350,115],[382,92],[408,100],[445,71],[483,82],[506,59]].forEach(([x, y]) => svg.append(svgElement("circle", { cx: x, cy: y, r: 4, fill: colors.accent })));
    svg.append(svgElement("line", { x1: 340, y1: 126, x2: 515, y2: 57, stroke: "#d15f7c", "stroke-width": 1.5, "stroke-dasharray": "4 3" }));
    label(420, 157, "LOW-DIMENSIONAL VIEW", 7);
    return svg;
  }

  if (title === "Natural Language Processing") {
    label(280, 19, "REPRESENT WORDS AS CONTEXTUAL MEANING", 9);
    drawDiagramNode(svg, 30, 64, 125, 45, "“bank”", colors, { fontSize: 10 });
    drawDiagramNode(svg, 204, 47, 150, 43, "river bank", colors, { fill: colors.fill, fontSize: 9 });
    drawDiagramNode(svg, 204, 111, 150, 43, "bank account", colors, { fontSize: 9 });
    line(157, 83, 197, 68, colors.accent, 2);
    line(157, 91, 197, 132, colors.line, 2);
    svg.append(
      svgElement("circle", { cx: 439, cy: 76, r: 33, fill: "#fff", stroke: colors.line, "stroke-width": 1.5 }),
      svgElement("circle", { cx: 488, cy: 131, r: 33, fill: colors.fill, stroke: colors.accent, "stroke-width": 1.5 }),
      svgElement("circle", { cx: 427, cy: 64, r: 4, fill: colors.accent }),
      svgElement("circle", { cx: 451, cy: 88, r: 4, fill: colors.accent }),
      svgElement("circle", { cx: 477, cy: 119, r: 4, fill: colors.ink }),
      svgElement("circle", { cx: 500, cy: 143, r: 4, fill: colors.ink }),
    );
    label(463, 33, "CONTEXT SPACE", 7);
    label(280, 177, "MEANING DEPENDS ON SURROUNDING WORDS", 8);
    return svg;
  }

  if (title === "Policy (Reinforcement Learning)") {
    label(280, 19, "A POLICY MAPS A STATE TO AN ACTION DISTRIBUTION", 8);
    drawDiagramNode(svg, 30, 67, 110, 50, "STATE sₜ", colors, { fontSize: 9 });
    drawDiagramNode(svg, 203, 67, 124, 50, "POLICY π(a|s)", colors, { fill: colors.fill, fontSize: 9 });
    line(144, 92, 196, 92, colors.accent, 2.5);
    const actions = [["LEFT", 0.2], ["WAIT", 0.3], ["RIGHT", 0.8]];
    actions.forEach(([action, probability], index) => {
      const y = 48 + index * 39;
      drawDiagramNode(svg, 380, y, 76, 25, action, colors, { fontSize: 7, radius: 5 });
      svg.append(svgElement("rect", { x: 464, y: y + 7, width: 66, height: 11, rx: 4, fill: "#fff", stroke: colors.line, "stroke-width": 1 }));
      svg.append(svgElement("rect", { x: 464, y: y + 7, width: 66 * probability, height: 11, rx: 4, fill: colors.accent }));
      line(333, 92, 372, y + 12, colors.line, 1.4);
    });
    label(280, 174, "SAMPLE OR SELECT AN ACTION FROM π(a|s)", 8);
    return svg;
  }

  if (title === "Validation Set") {
    label(280, 19, "COMPARE CANDIDATE MODELS WITHOUT TRAINING ON VALIDATION DATA", 7);
    line(63, 144, 515, 144, colors.ink, 1.3);
    line(63, 144, 63, 39, colors.ink, 1.3);
    svg.append(
      svgElement("polyline", { points: "80,126 135,94 190,76 245,62 300,56 355,54 410,52 485,51", fill: "none", stroke: "#5877df", "stroke-width": 2.4 }),
      svgElement("polyline", { points: "80,130 135,103 190,78 245,64 300,61 355,75 410,95 485,119", fill: "none", stroke: "#d15f7c", "stroke-width": 2.4 }),
      svgElement("line", { x1: 300, y1: 44, x2: 300, y2: 145, stroke: "#39a07b", "stroke-width": 1.8, "stroke-dasharray": "4 3" }),
    );
    label(300, 39, "SELECT CHECKPOINT", 7, "#287858");
    label(177, 161, "TRAIN", 8, "#405fc8");
    label(385, 161, "VALIDATION", 8, "#a3455c");
    return svg;
  }

  if (title === "Algorithms") {
    label(280, 19, "A FINITE SET OF STEPS WITH A CLEAR STOPPING CONDITION", 8);
    drawDiagramNode(svg, 37, 65, 98, 42, "INPUT", colors, { fontSize: 9 });
    drawDiagramNode(svg, 187, 65, 128, 42, "INSTRUCTIONS", colors, { fill: colors.fill, fontSize: 8 });
    svg.append(svgElement("path", { d: "M315 86h46m-9-8 9 8-9 8", fill: "none", stroke: colors.accent, "stroke-width": 2.4 }));
    svg.append(
      svgElement("path", { d: "M420 54l66 32-66 32-66-32z", fill: "#fff", stroke: colors.accent, "stroke-width": 2 }),
      svgElement("text", { x: 420, y: 89, fill: colors.ink, "text-anchor": "middle", "font-size": 8, "font-family": "sans-serif", "font-weight": 700 }, "STOP?"),
    );
    drawDiagramNode(svg, 397, 140, 96, 27, "OUTPUT", colors, { fontSize: 8, radius: 5 });
    svg.append(svgElement("path", { d: "M420 120v14m-7-7 7 7 7-7M486 86h31v-48H248v25", fill: "none", stroke: colors.line, "stroke-width": 1.5 }));
    label(500, 78, "YES", 7, "#287858");
    label(248, 49, "NO · REPEAT", 7, "#a3455c");
    return svg;
  }

  if (title === "Logic and Propositions") {
    label(280, 19, "LOGICAL OPERATORS COMBINE TRUE / FALSE PROPOSITIONS", 8);
    const table = [["P", "Q", "P AND Q"], ["T", "T", "T"], ["T", "F", "F"], ["F", "T", "F"], ["F", "F", "F"]];
    table.forEach((row, rowIndex) => {
      row.forEach((value, columnIndex) => {
        const x = 119 + columnIndex * 111;
        const y = 41 + rowIndex * 25;
        svg.append(svgElement("rect", { x, y, width: 104, height: 22, rx: 3, fill: rowIndex === 0 ? colors.fill : value === "T" ? "#e2f4ec" : "#fff", stroke: colors.line, "stroke-width": 1 }));
        label(x + 52, y + 15, value, 9);
      });
    });
    label(280, 178, "TRUTH TABLE DEFINES THE MEANING OF AND", 8);
    return svg;
  }

  if (title === "Problem Solving") {
    label(280, 19, "DECOMPOSE A GOAL, TEST A SOLUTION, THEN VERIFY IT", 8);
    drawDiagramNode(svg, 206, 35, 148, 34, "DEFINE GOAL", colors, { fill: colors.fill, fontSize: 8 });
    line(280, 70, 280, 83, colors.line, 1.8);
    line(118, 83, 442, 83, colors.line, 1.8);
    [118, 280, 442].forEach((x) => line(x, 83, x, 96, colors.line, 1.8));
    ["SUBPROBLEM 1", "SUBPROBLEM 2", "SUBPROBLEM 3"].forEach((name, index) => drawDiagramNode(svg, 60 + index * 162, 97, 116, 35, name, colors, { fontSize: 7 }));
    line(280, 132, 280, 146, colors.accent, 2);
    drawDiagramNode(svg, 201, 147, 158, 26, "TEST + VERIFY", colors, { fontSize: 8, radius: 5 });
    return svg;
  }

  if (title === "Python for Machine Learning") {
    label(280, 19, "A PYTHON TOOLCHAIN SUPPORTS THE ML LIFECYCLE", 9);
    svg.append(
      svgElement("rect", { x: 30, y: 37, width: 300, height: 123, rx: 9, fill: "#17243b", stroke: colors.line, "stroke-width": 1.5 }),
      svgElement("circle", { cx: 48, cy: 52, r: 4, fill: "#d15f7c" }),
      svgElement("circle", { cx: 62, cy: 52, r: 4, fill: "#ce963d" }),
      svgElement("circle", { cx: 76, cy: 52, r: 4, fill: "#39a07b" }),
      svgElement("text", { x: 52, y: 82, fill: "#b9d1ff", "font-size": 10, "font-family": "monospace" }, "import pandas as pd"),
      svgElement("text", { x: 52, y: 104, fill: "#c5a9e3", "font-size": 10, "font-family": "monospace" }, "X = pd.read_csv(...)"),
      svgElement("text", { x: 52, y: 126, fill: "#9bcfb9", "font-size": 10, "font-family": "monospace" }, "model.fit(X, y)"),
    );
    drawDiagramNode(svg, 371, 44, 153, 31, "NUMPY · ARRAYS", colors, { fontSize: 8 });
    drawDiagramNode(svg, 371, 82, 153, 31, "PANDAS · TABLES", colors, { fill: colors.fill, fontSize: 8 });
    drawDiagramNode(svg, 371, 120, 153, 31, "SKLEARN / PYTORCH", colors, { fontSize: 7 });
    label(280, 178, "LOAD DATA → FIT → EVALUATE", 8);
    return svg;
  }

  if (title === "Reinforcement Learning") {
    label(280, 19, "AN AGENT LEARNS FROM ACTIONS AND REWARDS", 9);
    drawDiagramNode(svg, 54, 59, 145, 58, "AGENT", colors, { fill: colors.fill, fontSize: 11 });
    drawDiagramNode(svg, 361, 59, 145, 58, "ENVIRONMENT", colors, { fontSize: 10 });
    svg.append(
      svgElement("path", { d: "M201 75h155m-10-8 10 8-10 8", fill: "none", stroke: colors.accent, "stroke-width": 2.7 }),
      svgElement("path", { d: "M356 104H201m10-8-10 8 10 8", fill: "none", stroke: "#39a07b", "stroke-width": 2.3 }),
      svgElement("text", { x: 278, y: 68, fill: colors.ink, "text-anchor": "middle", "font-size": 8, "font-family": "sans-serif", "font-weight": 800 }, "ACTION"),
      svgElement("text", { x: 278, y: 127, fill: "#287858", "text-anchor": "middle", "font-size": 8, "font-family": "sans-serif", "font-weight": 800 }, "STATE + REWARD"),
    );
    label(280, 165, "REPEAT, IMPROVE POLICY, MAXIMIZE RETURN", 8);
    return svg;
  }

  if (title === "Q-Learning") {
    label(280, 19, "LEARN ACTION VALUES Q(s,a) FROM REWARD + FUTURE VALUE", 7);
    const actions = ["LEFT", "STAY", "RIGHT"];
    const values = [[0.2, 0.6, 0.1], [0.4, 0.3, 0.9], [0.1, 0.7, 0.5]];
    actions.forEach((action, column) => {
      label(232 + column * 77, 51, action, 7);
      for (let row = 0; row < 3; row += 1) {
        const x = 199 + column * 77, y = 59 + row * 28;
        const value = values[row][column];
        svg.append(svgElement("rect", { x, y, width: 69, height: 24, rx: 4, fill: value > 0.75 ? colors.accent : value > 0.5 ? colors.fill : "#fff", stroke: colors.line, "stroke-width": 1 }));
        label(x + 34, y + 16, value.toFixed(1), 8, value > 0.75 ? "#fff" : colors.ink);
      }
    });
    ["s₁", "s₂", "s₃"].forEach((state, index) => label(181, 75 + index * 28, state, 8));
    drawDiagramNode(svg, 31, 78, 105, 47, "STATE s", colors, { fontSize: 9 });
    line(139, 101, 174, 101, colors.accent, 2.4);
    drawDiagramNode(svg, 428, 78, 105, 47, "argmaxₐ Q(s,a)", colors, { fill: colors.fill, fontSize: 8 });
    line(439, 66, 439, 57, colors.accent, 1.7);
    label(280, 171, "UPDATE THE STATE–ACTION VALUE TABLE", 8);
    return svg;
  }

  if (title === "Model-Based Reinforcement Learning") {
    label(280, 19, "LEARN A WORLD MODEL, SIMULATE, THEN PLAN", 9);
    drawDiagramNode(svg, 29, 68, 110, 50, "EXPERIENCE", colors, { fontSize: 8 });
    drawDiagramNode(svg, 223, 46, 118, 45, "TRANSITION\nMODEL", colors, { fill: colors.fill, fontSize: 8 });
    drawDiagramNode(svg, 223, 111, 118, 45, "PLANNER", colors, { fontSize: 9 });
    drawDiagramNode(svg, 420, 68, 110, 50, "ACTION", colors, { fontSize: 9 });
    line(141, 83, 215, 72, colors.accent, 2.1);
    line(282, 94, 282, 105, colors.accent, 2);
    line(347, 134, 414, 100, colors.accent, 2.3);
    svg.append(svgElement("path", { d: "M475 120C470 171 78 171 81 124", fill: "none", stroke: colors.line, "stroke-width": 1.5, "stroke-dasharray": "4 3" }));
    label(280, 177, "PREDICT CONSEQUENCES BEFORE ACTING", 8);
    return svg;
  }

  if (title === "Model-Free Reinforcement Learning") {
    label(280, 19, "LEARN DIRECTLY FROM SAMPLED EXPERIENCE", 9);
    const states = [{ x: 74, name: "sₜ" }, { x: 211, name: "sₜ₊₁" }, { x: 348, name: "sₜ₊₂" }];
    states.forEach(({ x, name }, index) => {
      circleNode(x, 81, name, index === 1 ? colors.fill : "#fff", 22);
      if (index < states.length - 1) line(x + 24, 81, states[index + 1].x - 24, 81, colors.accent, 2.4);
      drawDiagramNode(svg, x - 48, 123, 96, 28, index === 0 ? "aₜ" : index === 1 ? "aₜ₊₁" : "value update", colors, { fontSize: 7, radius: 5 });
    });
    svg.append(svgElement("path", { d: "M74 107C130 171 297 171 348 107", fill: "none", stroke: "#d15f7c", "stroke-width": 1.8, "stroke-dasharray": "4 3" }));
    label(280, 174, "NO EXPLICIT TRANSITION MODEL", 8, "#a3455c");
    return svg;
  }

  if (title === "Named Entity Recognition (NER)") {
    label(280, 19, "TAG SPANS THAT REFER TO PEOPLE, PLACES, AND ORGANIZATIONS", 8);
    const words = [
      { word: "Mira", tag: "PERSON", x: 38, width: 105, color: "#e8edff" },
      { word: "joined", tag: "", x: 161, width: 89, color: "#fff" },
      { word: "Northwind", tag: "ORG", x: 268, width: 125, color: "#eee5f9" },
      { word: "in", tag: "", x: 410, width: 48, color: "#fff" },
      { word: "Paris", tag: "LOC", x: 468, width: 63, color: "#e2f4ec" },
    ];
    words.forEach(({ word, tag, x, width, color }) => {
      svg.append(svgElement("rect", { x, y: 73, width, height: 37, rx: 8, fill: color, stroke: colors.line, "stroke-width": 1.4 }));
      label(x + width / 2, 97, word, 9);
      if (tag) label(x + width / 2, 130, tag, 7, colors.accent);
    });
    label(280, 170, "TOKEN SPAN → ENTITY TYPE", 8);
    return svg;
  }

  if (title === "POS Tagging") {
    label(280, 19, "PART-OF-SPEECH TAGS DESCRIBE GRAMMATICAL ROLES", 8);
    const words = [["The", "DET"], ["model", "NOUN"], ["learns", "VERB"]];
    words.forEach(([word, tag], index) => {
      const x = 65 + index * 150;
      drawDiagramNode(svg, x, 67, 112, 38, word, colors, { fill: index === 1 ? colors.fill : "#fff", fontSize: 10 });
      drawDiagramNode(svg, x + 17, 119, 78, 27, tag, colors, { fontSize: 8, radius: 6 });
      line(x + 56, 106, x + 56, 115, colors.accent, 1.5);
    });
    svg.append(svgElement("path", { d: "M125 63C184 31 271 31 325 63", fill: "none", stroke: colors.line, "stroke-width": 1.7 }));
    label(280, 174, "WORD CONTEXT HELPS RESOLVE TAG AMBIGUITY", 8);
    return svg;
  }

  if (title === "Tokenization") {
    label(280, 19, "SPLIT TEXT INTO SUBWORDS AND MAP THEM TO IDS", 9);
    drawDiagramNode(svg, 25, 68, 126, 46, "unhappiness", colors, { fontSize: 9 });
    line(155, 91, 190, 91, colors.accent, 2.3);
    const pieces = [["un", 195], ["happi", 280], ["ness", 365]];
    pieces.forEach(([piece, x], index) => {
      drawDiagramNode(svg, x, 62, 70, 32, piece, colors, { fill: index === 1 ? colors.fill : "#fff", fontSize: 8, radius: 5 });
      drawDiagramNode(svg, x, 112, 70, 28, `ID ${[42, 317, 91][index]}`, colors, { fontSize: 7, radius: 5 });
      line(x + 35, 96, x + 35, 108, colors.line, 1.4);
    });
    line(439, 91, 464, 91, colors.accent, 2.3);
    drawDiagramNode(svg, 469, 68, 70, 46, "TOKENS", colors, { fontSize: 8 });
    return svg;
  }

  if (title === "AdaBoost") {
    label(280, 19, "EACH WEAK LEARNER FOCUSES ON PREVIOUS ERRORS", 8);
    [[79, 74, 0.6], [173, 74, 1], [267, 74, 0.75], [361, 74, 0.55]].forEach(([x, y, weight], index) => {
      const radius = 5 + weight * 6;
      svg.append(svgElement("circle", { cx: x, cy: y, r: radius, fill: index === 1 ? "#ffe8ed" : colors.fill, stroke: index === 1 ? "#d15f7c" : colors.accent, "stroke-width": 1.5 }));
      if (index < 3) line(x + 16, y, x + 73, y, colors.line, 1.6);
      drawDiagramNode(svg, x - 29, 112, 58, 31, `STUMP ${index + 1}`, colors, { fontSize: 6, radius: 5 });
    });
    drawDiagramNode(svg, 438, 57, 91, 45, "WEIGHTED\nVOTE", colors, { fill: colors.fill, fontSize: 8 });
    line(390, 74, 431, 78, colors.accent, 2);
    label(173, 49, "HIGHER EXAMPLE WEIGHT", 7, "#a3455c");
    label(280, 169, "SEQUENTIAL STUMPS · WEIGHTED ENSEMBLE", 8);
    return svg;
  }

  if (title === "Gradient Boosting") {
    label(280, 19, "SUCCESSIVE TREES FIT THE REMAINING RESIDUALS", 9);
    const residuals = [[72, 0.9], [159, 0.65], [246, 0.42], [333, 0.23]];
    residuals.forEach(([x, scale], index) => {
      drawDiagramNode(svg, x, 51, 66, 35, `TREE ${index + 1}`, colors, { fill: index === 3 ? colors.fill : "#fff", fontSize: 7, radius: 5 });
      const h = 64 * scale;
      svg.append(svgElement("rect", { x: x + 17, y: 157 - h, width: 32, height: h, rx: 4, fill: index === 3 ? colors.accent : colors.line }));
      label(x + 33, 169, "RESIDUAL", 6);
      if (index < residuals.length - 1) line(x + 67, 68, x + 82, 68, colors.accent, 1.8);
    });
    drawDiagramNode(svg, 422, 61, 110, 53, "ADDED TO\nENSEMBLE", colors, { fill: "#e2f4ec", fontSize: 8 });
    line(401, 69, 416, 86, colors.accent, 1.8);
    label(280, 35, "REMAINING ERROR SHRINKS AT EACH STEP", 7, "#405fc8");
    return svg;
  }

  if (title === "DBSCAN") {
    label(280, 19, "DENSITY CONNECTS CORE POINTS · SPARSE POINTS BECOME NOISE", 7);
    const corePoints = [[115, 77], [143, 91], [172, 69], [188, 106], [132, 121], [350, 74], [378, 93], [402, 68], [423, 109]];
    corePoints.forEach(([x, y], index) => {
      const color = index < 5 ? "#5877df" : "#39a07b";
      svg.append(svgElement("circle", { cx: x, cy: y, r: 5, fill: color, stroke: "#fff", "stroke-width": 1.3 }));
    });
    svg.append(
      svgElement("circle", { cx: 150, cy: 91, r: 47, fill: "none", stroke: "#5877df", "stroke-width": 1.5, "stroke-dasharray": "4 3" }),
      svgElement("circle", { cx: 382, cy: 91, r: 47, fill: "none", stroke: "#39a07b", "stroke-width": 1.5, "stroke-dasharray": "4 3" }),
      svgElement("circle", { cx: 489, cy: 51, r: 5, fill: "#17243b" }),
      svgElement("path", { d: "M476 57l9-4", stroke: colors.ink, "stroke-width": 1.3 }),
    );
    label(489, 43, "NOISE", 7);
    label(150, 151, "DENSE CLUSTER", 7, "#405fc8");
    label(382, 151, "DENSE CLUSTER", 7, "#287858");
    label(280, 174, "EPS NEIGHBORHOOD + MINIMUM POINTS", 8);
    return svg;
  }

  if (title === "Clustering") {
    label(280, 19, "GROUP SIMILAR OBSERVATIONS BY PROXIMITY", 9);
    svg.append(svgElement("rect", { x: 40, y: 39, width: 480, height: 111, rx: 7, fill: "#fff", stroke: colors.line, "stroke-width": 1.2 }));
    const points = [
      [98, 70], [119, 85], [136, 60], [152, 100], [177, 78],
      [248, 122], [269, 108], [287, 132], [307, 116], [330, 140],
      [394, 73], [417, 89], [439, 62], [461, 102], [482, 77],
    ];
    points.forEach(([x, y], index) => {
      const color = index < 5 ? "#5877df" : index < 10 ? "#39a07b" : "#d15f7c";
      svg.append(svgElement("circle", { cx: x, cy: y, r: 5, fill: color, stroke: "#fff", "stroke-width": 1.2 }));
    });
    label(137, 137, "GROUP A", 7, "#405fc8");
    label(289, 89, "GROUP B", 7, "#287858");
    label(438, 136, "GROUP C", 7, "#a3455c");
    label(280, 174, "SIMILARITY · DISTANCE · CLUSTER ASSIGNMENT", 8);
    return svg;
  }

  if (title === "Decision Tree") {
    label(280, 19, "FEATURE QUESTIONS SPLIT DATA INTO PREDICTION LEAVES", 8);
    svg.append(svgElement("path", { d: "M280 64v28M280 92H135v30m145-30h145v30", fill: "none", stroke: colors.line, "stroke-width": 2.3 }));
    drawDiagramNode(svg, 205, 28, 150, 37, "HOURS > 4?", colors, { fill: colors.fill, fontSize: 8 });
    drawDiagramNode(svg, 60, 122, 150, 40, "PASS", colors, { fill: "#e2f4ec", fontSize: 9 });
    drawDiagramNode(svg, 350, 122, 150, 40, "FAIL", colors, { fill: "#ffe8ed", fontSize: 9 });
    label(178, 109, "YES", 7, "#287858");
    label(382, 109, "NO", 7, "#a3455c");
    return svg;
  }

  if (title === "Hierarchical Clustering") {
    label(280, 19, "A DENDROGRAM SHOWS WHICH POINTS MERGE FIRST", 9);
    const leaves = [80, 160, 240, 320, 400, 480];
    svg.append(svgElement("path", { d: "M80 142V120h80v22M240 142V120h80v22M120 120V91h160v29M400 142V120h80v22M200 91V63h220v57", fill: "none", stroke: colors.accent, "stroke-width": 2.2, "stroke-linecap": "round" }));
    leaves.forEach((x, index) => {
      svg.append(svgElement("circle", { cx: x, cy: 145, r: 6, fill: ["#5877df", "#5877df", "#39a07b", "#39a07b", "#d15f7c", "#d15f7c"][index] }));
      label(x, 166, `P${index + 1}`, 7);
    });
    line(49, 143, 49, 53, colors.ink, 1.2);
    label(25, 91, "DISTANCE", 7);
    label(280, 40, "MERGE AT HEIGHT = DISSIMILARITY", 7, "#405fc8");
    return svg;
  }

  if (title === "Feature Selection") {
    label(280, 19, "KEEP USEFUL FEATURES · DROP IRRELEVANT OR REDUNDANT ONES", 8);
    ["AGE", "ZIP", "COLOR", "TENURE", "ID"].forEach((feature, index) => {
      const x = 35 + index * 63;
      const selected = index === 0 || index === 3;
      drawDiagramNode(svg, x, 59, 54, 34, feature, colors, { fill: selected ? colors.fill : "#fff", fontSize: 7, radius: 5 });
      if (!selected) svg.append(svgElement("path", { d: `M${x + 8} 64l38 24m0-24L${x + 8} 88`, stroke: "#d15f7c", "stroke-width": 1.5 }));
      if (selected) line(x + 27, 96, 280, 128, colors.accent, 1.5);
    });
    drawDiagramNode(svg, 226, 128, 108, 32, "MODEL INPUT", colors, { fill: "#e2f4ec", fontSize: 8, radius: 5 });
    label(280, 174, "FIT FEATURE SELECTION INSIDE EACH TRAINING FOLD", 7);
    return svg;
  }

  if (title === "Imbalanced Data") {
    label(280, 19, "CLASS FREQUENCY CAN HIDE MINORITY-CLASS ERRORS", 8);
    line(55, 144, 328, 144, colors.ink, 1.2);
    svg.append(
      svgElement("rect", { x: 93, y: 56, width: 62, height: 88, rx: 5, fill: colors.line }),
      svgElement("rect", { x: 191, y: 119, width: 62, height: 25, rx: 5, fill: "#d15f7c" }),
    );
    label(124, 48, "950", 8);
    label(222, 111, "50", 8, "#a3455c");
    label(124, 160, "MAJORITY", 7);
    label(222, 160, "MINORITY", 7, "#a3455c");
    drawDiagramNode(svg, 354, 53, 166, 35, "STRATIFY / REWEIGHT", colors, { fill: colors.fill, fontSize: 7 });
    drawDiagramNode(svg, 354, 103, 166, 35, "CHECK RECALL + PR", colors, { fontSize: 7 });
    line(324, 87, 348, 71, colors.accent, 1.8);
    line(324, 112, 348, 120, colors.line, 1.5);
    return svg;
  }

  if (title === "Linear Regression") {
    label(280, 19, "FIT y = β₀ + β₁x TO MINIMIZE SQUARED RESIDUALS", 8);
    svg.append(svgElement("path", { d: "M63 145V39M63 145H520", fill: "none", stroke: colors.ink, "stroke-width": 1.3 }));
    const points = [[95, 119], [145, 98], [200, 105], [254, 75], [315, 88], [373, 55], [443, 67], [490, 44]];
    points.forEach(([x, y], index) => {
      const fittedY = 132 - (x - 80) * 0.18;
      svg.append(svgElement("line", { x1: x, y1: y, x2: x, y2: fittedY, stroke: colors.line, "stroke-width": 1.2, "stroke-dasharray": "3 3" }));
      svg.append(svgElement("circle", { cx: x, cy: y, r: 4.5, fill: index === 4 ? "#d15f7c" : colors.accent, stroke: "#fff", "stroke-width": 1.2 }));
    });
    svg.append(svgElement("path", { d: "M80 129L510 51", fill: "none", stroke: "#d15f7c", "stroke-width": 2.5 }));
    label(438, 39, "BEST-FIT LINE", 7, "#a3455c");
    label(280, 174, "VERTICAL DISTANCE = RESIDUAL", 8);
    return svg;
  }

  if (title === "Regression") {
    label(280, 19, "COMPARE PREDICTED VALUES WITH OBSERVED VALUES", 9);
    svg.append(svgElement("path", { d: "M74 145V34M74 145H508", fill: "none", stroke: colors.ink, "stroke-width": 1.3 }));
    svg.append(svgElement("path", { d: "M85 137L495 42", fill: "none", stroke: colors.line, "stroke-width": 2, "stroke-dasharray": "5 4" }));
    [[116,126],[157,118],[204,107],[247,105],[294,86],[344,88],[393,66],[440,65],[478,53]].forEach(([x, y], index) => {
      svg.append(svgElement("circle", { cx: x, cy: y + (index % 2 ? 10 : -8), r: 5, fill: index > 5 ? "#39a07b" : colors.accent, stroke: "#fff", "stroke-width": 1.2 }));
    });
    label(284, 165, "PREDICTED", 8);
    label(23, 88, "OBSERVED", 7);
    label(280, 34, "POINTS NEAR THE DIAGONAL ARE ACCURATE", 7, "#287858");
    return svg;
  }

  if (title === "Normalization Methods") {
    label(280, 19, "SCALING PUTS FEATURES ON COMPARABLE RANGES", 9);
    label(135, 44, "BEFORE", 8);
    label(422, 44, "AFTER", 8);
    [0, 1, 2, 3].forEach((index) => {
      const y = 58 + index * 27;
      svg.append(svgElement("rect", { x: 38, y, width: 199, height: 17, rx: 4, fill: "#fff", stroke: colors.line, "stroke-width": 1 }));
      svg.append(svgElement("rect", { x: 38, y, width: [63, 154, 91, 177][index], height: 17, rx: 4, fill: index === 2 ? "#d15f7c" : colors.line }));
      svg.append(svgElement("rect", { x: 323, y, width: 199, height: 17, rx: 4, fill: "#fff", stroke: colors.line, "stroke-width": 1 }));
      svg.append(svgElement("rect", { x: 323, y, width: [111, 118, 105, 122][index], height: 17, rx: 4, fill: index === 2 ? colors.accent : colors.fill }));
    });
    line(245, 106, 315, 106, colors.accent, 2.5);
    label(280, 171, "FIT SCALER ON TRAINING DATA · APPLY SAME SCALE", 8);
    return svg;
  }

  if (title === "Regularization (Lasso, Ridge, Elastic Net)") {
    label(280, 19, "PENALTY SHRINKS COEFFICIENTS TO LIMIT OVERFITTING", 8);
    const names = ["w₁", "w₂", "w₃", "w₄", "w₅", "w₆"];
    const before = [62, 46, 68, 38, 53, 59];
    const after = [39, 3, 35, 2, 26, 34];
    names.forEach((name, index) => {
      const x = 67 + index * 78;
      svg.append(
        svgElement("line", { x1: x, y1: 67, x2: x, y2: 67 + before[index], stroke: colors.line, "stroke-width": 13, "stroke-linecap": "round" }),
        svgElement("line", { x1: x, y1: 128, x2: x, y2: 128 - after[index], stroke: colors.accent, "stroke-width": 13, "stroke-linecap": "round" }),
      );
      label(x, 154, name, 8);
    });
    line(42, 128, 518, 128, colors.ink, 1.1);
    label(280, 50, "UNPENALIZED", 7);
    label(280, 176, "PENALIZED · LASSO CAN SET SOME WEIGHTS TO ZERO", 7, "#405fc8");
    return svg;
  }

  if (title === "Numerical Methods") {
    label(280, 19, "ITERATIVE APPROXIMATIONS CONVERGE TO A ROOT", 9);
    svg.append(svgElement("path", { d: "M58 143H518M58 143V35", fill: "none", stroke: colors.ink, "stroke-width": 1.3 }));
    svg.append(svgElement("path", { d: "M75 132C132 130 163 120 197 99S250 55 280 51S355 52 502 51", fill: "none", stroke: colors.accent, "stroke-width": 2.5 }));
    const iterates = [[95, 128], [166, 112], [225, 77], [272, 53], [288, 51]];
    iterates.forEach(([x, y], index) => {
      svg.append(svgElement("circle", { cx: x, cy: y, r: 4.5, fill: index === iterates.length - 1 ? "#39a07b" : colors.accent }));
      line(x, y, x, 143, colors.line, 1, "3 3");
    });
    label(288, 39, "ROOT", 7, "#287858");
    label(280, 170, "REPEAT UNTIL ERROR IS WITHIN TOLERANCE", 8);
    return svg;
  }

  if (title === "Optimization") {
    label(280, 19, "SEARCH PARAMETERS FOR A FEASIBLE LOW-COST SOLUTION", 8);
    const contours = [
      { cx: 358, cy: 93, rx: 157, ry: 68 },
      { cx: 358, cy: 93, rx: 112, ry: 49 },
      { cx: 358, cy: 93, rx: 65, ry: 28 },
      { cx: 358, cy: 93, rx: 25, ry: 11 },
    ];
    contours.forEach(({ cx, cy, rx, ry }, index) => svg.append(svgElement("ellipse", { cx, cy, rx, ry, fill: "none", stroke: index === 3 ? colors.accent : colors.line, "stroke-width": index === 3 ? 2 : 1.5 })));
    svg.append(
      svgElement("path", { d: "M90 47l74 30 55-17 58 22 42-1 35 12", fill: "none", stroke: "#d15f7c", "stroke-width": 2.5 }),
      svgElement("circle", { cx: 354, cy: 93, r: 5, fill: "#39a07b" }),
    );
    [[90,47],[164,77],[219,60],[277,82],[319,81]].forEach(([x, y]) => svg.append(svgElement("circle", { cx: x, cy: y, r: 4, fill: "#d15f7c" })));
    label(358, 98, "MIN", 7, "#287858");
    label(280, 174, "MOVE TOWARD A BETTER OBJECTIVE VALUE", 8);
    return svg;
  }

  if (title === "SARSA") {
    label(280, 19, "ON-POLICY UPDATE USES THE NEXT ACTION ACTUALLY TAKEN", 8);
    const tuple = [["sₜ", 38], ["aₜ", 142], ["rₜ₊₁", 246], ["sₜ₊₁", 350], ["aₜ₊₁", 454]];
    tuple.forEach(([name, x], index) => {
      circleNode(x + 32, 85, name, index === 4 ? colors.fill : "#fff", 24);
      if (index < tuple.length - 1) line(x + 59, 85, x + 101, 85, colors.accent, 2.2);
    });
    svg.append(svgElement("path", { d: "M486 113C469 163 84 163 70 113", fill: "none", stroke: "#39a07b", "stroke-width": 1.8, "stroke-dasharray": "4 3" }));
    label(280, 151, "Sₜ, Aₜ, Rₜ₊₁, Sₜ₊₁, Aₜ₊₁", 9, "#405fc8");
    label(280, 176, "THE NEXT POLICY ACTION IS PART OF THE UPDATE", 7);
    return svg;
  }

  if (title === "Temporal-Difference Learning") {
    label(280, 19, "CORRECT A VALUE ESTIMATE USING A BOOTSTRAPPED TARGET", 8);
    drawDiagramNode(svg, 28, 67, 123, 48, "V(sₜ)", colors, { fontSize: 10 });
    drawDiagramNode(svg, 218, 67, 123, 48, "rₜ₊₁ + γV(sₜ₊₁)", colors, { fill: colors.fill, fontSize: 8 });
    drawDiagramNode(svg, 408, 67, 123, 48, "UPDATED V(sₜ)", colors, { fontSize: 9 });
    line(153, 91, 211, 91, colors.accent, 2.2);
    line(343, 91, 401, 91, colors.accent, 2.2);
    svg.append(svgElement("path", { d: "M90 119v26h380v-26", fill: "none", stroke: "#d15f7c", "stroke-width": 1.8, "stroke-dasharray": "4 3" }));
    label(280, 163, "TD ERROR = TARGET − CURRENT ESTIMATE", 8, "#a3455c");
    return svg;
  }

  if (title === "Parameter Estimation") {
    label(280, 19, "SAMPLE DATA PRODUCES AN ESTIMATE AND UNCERTAINTY INTERVAL", 7);
    [[48, 93], [68, 72], [88, 106], [108, 83], [128, 99], [148, 68], [168, 91]].forEach(([x, y]) => svg.append(svgElement("circle", { cx: x, cy: y, r: 4.5, fill: colors.accent })));
    line(39, 121, 177, 121, colors.ink, 1.3);
    label(108, 143, "SAMPLE", 8);
    line(182, 91, 214, 91, colors.accent, 2.3);
    drawDiagramNode(svg, 219, 66, 104, 50, "ESTIMATE θ̂", colors, { fill: colors.fill, fontSize: 9 });
    line(327, 91, 359, 91, colors.accent, 2.3);
    line(370, 91, 519, 91, colors.accent, 3.2);
    line(370, 76, 370, 106, colors.ink, 1.8);
    line(519, 76, 519, 106, colors.ink, 1.8);
    svg.append(svgElement("circle", { cx: 446, cy: 91, r: 7, fill: "#d15f7c" }));
    label(370, 126, "LOWER", 7);
    label(446, 126, "ESTIMATE", 7, "#a3455c");
    label(519, 126, "UPPER", 7);
    label(445, 148, "CONFIDENCE INTERVAL", 8);
    return svg;
  }

  if (concept[1] === "Artificial Intelligence" && title === "Artificial Intelligence") {
    label(280, 20, "AI BRINGS TOGETHER MULTIPLE CAPABILITIES", 9);
    const center = { x: 280, y: 95 };
    const branches = [
      { x: 110, y: 62, text: "LEARNING" },
      { x: 450, y: 62, text: "REASONING" },
      { x: 110, y: 130, text: "PERCEPTION" },
      { x: 450, y: 130, text: "ACTION" },
    ];
    branches.forEach(({ x, y, text }) => {
      line(center.x, center.y, x, y, colors.line, 2);
      drawDiagramNode(svg, x - 65, y - 20, 130, 40, text, colors, { fontSize: 9 });
    });
    svg.append(svgElement("circle", { cx: center.x, cy: center.y, r: 39, fill: colors.fill, stroke: colors.accent, "stroke-width": 3 }));
    label(center.x, center.y + 5, "AI", 17);
    label(280, 179, "MACHINE LEARNING IS ONE WAY TO BUILD AI", 8);
    return svg;
  }

  if (concept[1] === "Artificial Intelligence" && title === "Agentic AI (AI Agents)") {
    label(280, 19, "GOAL-DIRECTED AGENT WITH TOOLS, MEMORY, AND FEEDBACK", 8);
    const nodes = [
      { x: 58, y: 73, w: 105, h: 42, text: "GOAL" },
      { x: 226, y: 43, w: 108, h: 42, text: "PLANNER" },
      { x: 397, y: 73, w: 105, h: 42, text: "TOOLS" },
      { x: 332, y: 127, w: 105, h: 38, text: "MEMORY" },
      { x: 111, y: 127, w: 105, h: 38, text: "OBSERVE" },
    ];
    nodes.forEach(({ x, y, w, h, text }) => drawDiagramNode(svg, x, y, w, h, text, colors, { fill: text === "PLANNER" ? colors.fill : "#fff", fontSize: 8 }));
    svg.append(
      svgElement("circle", { cx: 280, cy: 108, r: 26, fill: colors.fill, stroke: colors.accent, "stroke-width": 2.5 }),
      svgElement("text", { x: 280, y: 112, fill: colors.ink, "text-anchor": "middle", "font-size": 8, "font-family": "sans-serif", "font-weight": 800 }, "AGENT"),
      svgElement("path", { d: "M163 87 254 101M280 81V84M306 101l91-14M398 115l-57 18M222 136l-57-21", fill: "none", stroke: colors.line, "stroke-width": 2 }),
      svgElement("path", { d: "M435 148C500 177 80 177 111 148", fill: "none", stroke: "#39a07b", "stroke-width": 2, "stroke-dasharray": "5 3" }),
      svgElement("path", { d: "M475 45l13 5v13c0 12-10 19-13 20-3-1-13-8-13-20V50z", fill: "#fff", stroke: "#d15f7c", "stroke-width": 1.5 }),
    );
    label(280, 177, "REVIEW ACTIONS · KEEP AUTONOMY GUARDED", 7, "#a3455c");
    return svg;
  }

  if (concept[1] === "Artificial Intelligence" && title === "Generative AI") {
    label(280, 19, "SAMPLE NEW CONTENT FROM LEARNED PATTERNS", 9);
    drawDiagramNode(svg, 24, 66, 104, 48, "PROMPT", colors, { fontSize: 9 });
    drawDiagramNode(svg, 179, 58, 140, 64, "GENERATOR", colors, { fill: colors.fill, fontSize: 10 });
    line(130, 90, 171, 90, colors.accent, 2.5);
    ["TEXT", "IMAGE", "AUDIO", "CODE"].forEach((kind, index) => {
      const x = 388 + (index % 2) * 90;
      const y = 52 + Math.floor(index / 2) * 55;
      drawDiagramNode(svg, x, y, 78, 35, kind, colors, { fill: index === 0 ? "#fff" : colors.fill, fontSize: 8 });
      line(321, 90, x - 5, y + 17, colors.line, 1.5);
    });
    [0, 1, 2, 3].forEach((index) => {
      svg.append(svgElement("rect", { x: 191 + index * 27, y: 132, width: 20, height: 19, rx: 4, fill: index === 2 ? "#ffe8ed" : "#fff", stroke: colors.line, "stroke-width": 1.2 }));
    });
    label(245, 166, "NEXT-TOKEN SAMPLING", 7, "#405fc8");
    label(458, 166, "CONTENT SAMPLES", 7);
    return svg;
  }

  if (concept[1] === "Artificial Intelligence" && title === "Evolutionary Algorithms") {
    label(280, 19, "POPULATIONS EVOLVE TOWARD HIGHER FITNESS", 9);
    label(135, 47, "GENERATION t", 8);
    label(433, 47, "GENERATION t + 1", 8);
    const candidates = [
      { y: 66, width: 48, selected: false },
      { y: 92, width: 72, selected: true },
      { y: 118, width: 36, selected: false },
    ];
    candidates.forEach(({ y, width, selected }, index) => {
      drawDiagramNode(svg, 38, y, 42, 18, `C${index + 1}`, colors, { fill: selected ? colors.fill : "#fff", radius: 5, fontSize: 7 });
      svg.append(svgElement("rect", { x: 89, y: y + 3, width: 100, height: 12, rx: 5, fill: "#fff", stroke: colors.line, "stroke-width": 1 }));
      svg.append(svgElement("rect", { x: 89, y: y + 3, width, height: 12, rx: 5, fill: selected ? colors.accent : colors.line }));
      if (selected) svg.append(svgElement("circle", { cx: 201, cy: y + 9, r: 7, fill: "#39a07b" }));
    });
    drawDiagramNode(svg, 234, 76, 96, 42, "SELECT + VARY", colors, { fill: colors.fill, fontSize: 8 });
    line(207, 100, 228, 98, colors.accent, 2.3);
    [0, 1, 2].forEach((index) => {
      const y = 66 + index * 26;
      drawDiagramNode(svg, 376, y, 112, 19, `C′${index + 1}`, colors, { fill: index === 1 ? "#e2f4ec" : "#fff", radius: 5, fontSize: 7 });
      line(332, 97, 368, y + 9, colors.line, 1.4);
    });
    label(139, 158, "FITNESS SCORES", 7, "#405fc8");
    label(280, 169, "SELECT → RECOMBINE / MUTATE → NEW POPULATION", 8);
    return svg;
  }

  if (concept[1] === "Artificial Intelligence" && title === "Genetic Algorithms") {
    label(280, 19, "CROSSOVER + MUTATION CREATE NEW CANDIDATES", 9);
    label(107, 48, "PARENTS", 8);
    const drawChromosome = (x, y, bits, colorIndex) => bits.forEach((bit, index) => {
      const fill = colorIndex === index ? "#ffe8ed" : index % 2 ? colors.fill : "#fff";
      svg.append(svgElement("rect", { x: x + index * 23, y, width: 19, height: 27, rx: 3, fill, stroke: colors.line, "stroke-width": 1 }));
      label(x + index * 23 + 9, y + 18, bit, 9);
    });
    drawChromosome(40, 61, ["1", "0", "1", "1", "0", "0"], -1);
    drawChromosome(40, 104, ["0", "1", "0", "0", "1", "1"], -1);
    label(179, 93, "CUT", 7, "#a3455c");
    svg.append(svgElement("line", { x1: 181, y1: 56, x2: 181, y2: 145, stroke: "#d15f7c", "stroke-width": 1.5, "stroke-dasharray": "4 3" }));
    svg.append(svgElement("path", { d: "M190 92h46m-8-7 8 7-8 7", fill: "none", stroke: colors.accent, "stroke-width": 2.5 }));
    label(315, 48, "OFFSPRING", 8);
    drawChromosome(266, 61, ["1", "0", "0", "0", "1", "1"], -1);
    drawChromosome(266, 104, ["0", "1", "1", "1", "0", "0"], 4);
    svg.append(svgElement("path", { d: "M367 116l8 8m0-8-8 8", stroke: "#d15f7c", "stroke-width": 2 }));
    drawDiagramNode(svg, 420, 77, 116, 48, "FITNESS\nSCORE", colors, { fill: colors.fill, fontSize: 8 });
    label(280, 169, "SELECT PARENTS → CROSS OVER → MUTATE → SCORE", 8);
    return svg;
  }

  if (concept[1] === "Artificial Intelligence" && title === "Intelligent Systems") {
    label(280, 19, "SENSE ENVIRONMENT · UPDATE STATE · CHOOSE ACTION", 8);
    svg.append(svgElement("rect", { x: 142, y: 47, width: 276, height: 108, rx: 18, fill: "#fff", stroke: colors.line, "stroke-width": 1.5, "stroke-dasharray": "5 3" }));
    label(280, 63, "INTELLIGENT SYSTEM", 8);
    drawDiagramNode(svg, 28, 79, 104, 48, "SENSORS", colors, { fontSize: 9 });
    drawDiagramNode(svg, 164, 83, 106, 42, "STATE + KNOWLEDGE", colors, { fill: colors.fill, fontSize: 7 });
    drawDiagramNode(svg, 292, 83, 106, 42, "REASONER", colors, { fontSize: 8 });
    drawDiagramNode(svg, 428, 79, 104, 48, "ACTIONS", colors, { fontSize: 9 });
    line(134, 103, 158, 103, colors.accent, 2.3);
    line(272, 103, 286, 103, colors.accent, 2.3);
    line(400, 103, 422, 103, colors.accent, 2.3);
    svg.append(svgElement("path", { d: "M480 131C470 171 87 171 80 132", fill: "none", stroke: "#39a07b", "stroke-width": 2, "stroke-dasharray": "5 3" }));
    label(280, 178, "FEEDBACK UPDATES THE SYSTEM'S VIEW OF THE WORLD", 7, "#287858");
    return svg;
  }

  if (concept[1] === "Artificial Intelligence" && title === "Robotics") {
    label(280, 19, "ROBOT BODY LINKS PERCEPTION TO PHYSICAL ACTION", 9);
    svg.append(
      svgElement("circle", { cx: 280, cy: 62, r: 24, fill: colors.fill, stroke: colors.accent, "stroke-width": 2 }),
      svgElement("rect", { x: 239, y: 88, width: 82, height: 56, rx: 18, fill: "#fff", stroke: colors.accent, "stroke-width": 2 }),
      svgElement("line", { x1: 250, y1: 142, x2: 229, y2: 166, stroke: colors.ink, "stroke-width": 5, "stroke-linecap": "round" }),
      svgElement("line", { x1: 310, y1: 142, x2: 331, y2: 166, stroke: colors.ink, "stroke-width": 5, "stroke-linecap": "round" }),
      svgElement("line", { x1: 240, y1: 102, x2: 207, y2: 126, stroke: colors.ink, "stroke-width": 5, "stroke-linecap": "round" }),
      svgElement("line", { x1: 320, y1: 102, x2: 353, y2: 126, stroke: colors.ink, "stroke-width": 5, "stroke-linecap": "round" }),
      svgElement("circle", { cx: 272, cy: 61, r: 3, fill: colors.accent }),
      svgElement("circle", { cx: 288, cy: 61, r: 3, fill: colors.accent }),
      svgElement("path", { d: "M280 38V28m-15 2 15-12 15 12M239 100 203 77m118 23 36-23", fill: "none", stroke: colors.line, "stroke-width": 1.5, "stroke-dasharray": "4 3" }),
    );
    drawDiagramNode(svg, 28, 50, 124, 38, "SENSORS", colors, { fontSize: 8 });
    drawDiagramNode(svg, 408, 50, 124, 38, "ENVIRONMENT", colors, { fontSize: 8 });
    drawDiagramNode(svg, 214, 159, 132, 22, "MOTORS / ACTUATORS", colors, { fill: colors.fill, radius: 6, fontSize: 7 });
    label(280, 111, "CONTROL", 7, "#405fc8");
    return svg;
  }

  if (concept[1] === "Artificial Intelligence" && title === "Graph Theory") {
    label(280, 19, "VERTICES, EDGES, WEIGHTS, AND A HIGHLIGHTED PATH", 8);
    const points = [
      { x: 68, y: 95, label: "A" }, { x: 180, y: 55, label: "B" }, { x: 185, y: 137, label: "C" },
      { x: 315, y: 55, label: "D" }, { x: 325, y: 137, label: "E" }, { x: 480, y: 96, label: "F" },
    ];
    const edges = [[0, 1, "4"], [0, 2, "2"], [1, 2, "1"], [1, 3, "5"], [2, 4, "3"], [3, 4, "2"], [3, 5, "4"], [4, 5, "1"]];
    edges.forEach(([a, b, weight], index) => {
      const from = points[a], to = points[b];
      line(from.x, from.y, to.x, to.y, index < 3 ? colors.accent : colors.line, index < 3 ? 3 : 1.8);
      label((from.x + to.x) / 2, (from.y + to.y) / 2 - 5, weight, 7, index < 3 ? "#405fc8" : colors.ink);
    });
    points.forEach(({ x, y, label: node }, index) => circleNode(x, y, node, index === 0 || index === 2 || index === 4 ? colors.fill : "#fff", 14));
    label(280, 174, "PATH A → C → E · TOTAL WEIGHT 5", 8, "#405fc8");
    return svg;
  }

  if (concept[1] === "Artificial Intelligence" && (title === "Informed Search" || title === "Uninformed Search" || title === "Searching Algorithms")) {
    if (title === "Informed Search") {
      label(280, 19, "A* PRIORITIZES STATES USING f(n) = g(n) + h(n)", 8);
      const nodes = [
        { x: 280, y: 53, text: "S\n0 + 7 = 7" },
        { x: 145, y: 108, text: "A\n2 + 5 = 7" },
        { x: 415, y: 108, text: "B\n3 + 2 = 5" },
        { x: 415, y: 157, text: "GOAL\n5 + 0 = 5" },
      ];
      svg.append(svgElement("path", { d: "M280 73 145 94M280 73 415 94M415 129v15", fill: "none", stroke: colors.line, "stroke-width": 2 }));
      svg.append(svgElement("path", { d: "M280 73 415 94 415 144", fill: "none", stroke: colors.accent, "stroke-width": 3 }));
      nodes.forEach(({ x, y, text }, index) => drawDiagramNode(svg, x - 48, y - 18, 96, 36, text, colors, { fill: index > 1 ? colors.fill : "#fff", radius: 8, fontSize: 8 }));
      label(145, 145, "LESS PROMISING", 7);
      return svg;
    }

    if (title === "Uninformed Search") {
      label(280, 19, "BREADTH-FIRST SEARCH EXPANDS ONE LEVEL AT A TIME", 8);
      svg.append(svgElement("path", { d: "M280 61v21M280 82H145v23m135-23h135v23m-135 0H82v22m63-22v22m135-22v22m65-22H478v22", fill: "none", stroke: colors.line, "stroke-width": 2 }));
      [[280, 47, "S", "1"], [145, 96, "A", "2"], [415, 96, "B", "3"], [82, 143, "C", "4"], [208, 143, "D", "5"], [352, 143, "E", "6"], [478, 143, "G", "7"]].forEach(([x, y, name, order]) => {
        circleNode(x, y, name, name === "G" ? "#e2f4ec" : colors.fill, 14);
        label(x + 19, y - 13, order, 7, "#405fc8");
      });
      label(280, 174, "QUEUE: A, B → C, D, E → GOAL", 8);
      return svg;
    }

    label(280, 19, "SEARCH METHODS EXPLORE A STATE SPACE", 9);
    const points = [[280, 52], [145, 101], [415, 101], [80, 151], [210, 151], [350, 151], [480, 151]];
    [[0, 1], [0, 2], [1, 3], [1, 4], [2, 5], [2, 6]].forEach(([a, b], index) => {
      line(points[a][0], points[a][1], points[b][0], points[b][1], index === 0 || index === 2 || index === 4 ? colors.accent : colors.line, index === 0 || index === 2 || index === 4 ? 2.5 : 1.5);
    });
    points.forEach(([x, y], index) => circleNode(x, y, ["S", "A", "B", "C", "D", "E", "G"][index], index === 6 ? "#e2f4ec" : "#fff", 13));
    drawDiagramNode(svg, 26, 34, 96, 29, "BFS · QUEUE", colors, { fontSize: 7 });
    drawDiagramNode(svg, 438, 34, 96, 29, "DFS · STACK", colors, { fontSize: 7 });
    label(280, 178, "FRONTIER ORDER CHANGES WHICH STATES ARE EXPLORED", 7);
    return svg;
  }

  if (concept[1] === "Artificial Intelligence" && title === "Generative AI") {
    label(280, 19, "SAMPLE NEW CONTENT FROM LEARNED PATTERNS", 9);
    drawDiagramNode(svg, 24, 66, 104, 48, "PROMPT", colors, { fontSize: 9 });
    drawDiagramNode(svg, 179, 58, 140, 64, "GENERATOR", colors, { fill: colors.fill, fontSize: 10 });
    line(130, 90, 171, 90, colors.accent, 2.5);
    ["TEXT", "IMAGE", "AUDIO", "CODE"].forEach((kind, index) => {
      const x = 388 + (index % 2) * 90;
      const y = 52 + Math.floor(index / 2) * 55;
      drawDiagramNode(svg, x, y, 78, 35, kind, colors, { fill: index === 0 ? "#fff" : colors.fill, fontSize: 8 });
      line(321, 90, x - 5, y + 17, colors.line, 1.5);
    });
    [0, 1, 2, 3].forEach((index) => {
      svg.append(svgElement("rect", { x: 191 + index * 27, y: 132, width: 20, height: 19, rx: 4, fill: index === 2 ? "#ffe8ed" : "#fff", stroke: colors.line, "stroke-width": 1.2 }));
    });
    label(245, 166, "NEXT-TOKEN SAMPLING", 7, "#405fc8");
    label(458, 166, "CONTENT SAMPLES", 7);
    return svg;
  }

  if (concept[1] === "Deep Learning" && title === "Backpropagation") {
    label(280, 19, "FORWARD PREDICTION · BACKWARD GRADIENTS", 9);
    drawDiagramNode(svg, 30, 66, 104, 48, "INPUT", colors, { fontSize: 9 });
    drawDiagramNode(svg, 174, 66, 104, 48, "NETWORK", colors, { fill: colors.fill, fontSize: 9 });
    drawDiagramNode(svg, 318, 66, 104, 48, "LOSS", colors, { fill: "#ffe8ed", fontSize: 9 });
    drawDiagramNode(svg, 462, 66, 72, 48, "UPDATE", colors, { fontSize: 8 });
    line(136, 90, 168, 90, colors.accent, 2.5);
    line(280, 90, 312, 90, colors.accent, 2.5);
    line(424, 90, 456, 90, colors.accent, 2.5);
    svg.append(svgElement("path", { d: "M369 118C350 165 205 165 193 118", fill: "none", stroke: "#d15f7c", "stroke-width": 2.5, "stroke-dasharray": "5 3" }));
    label(280, 157, "CHAIN RULE SENDS LOSS GRADIENTS BACK TO WEIGHTS", 8, "#a3455c");
    return svg;
  }

  if (concept[1] === "Deep Learning" && title === "Batch Normalization") {
    label(280, 19, "NORMALIZE A MINI-BATCH, THEN LEARN SCALE + SHIFT", 9);
    const groups = [
      { x: 90, values: [74, 91, 107, 124], heading: "ACTIVATIONS" },
      { x: 280, values: [69, 84, 99, 114, 129], heading: "ZERO MEAN · UNIT VARIANCE" },
      { x: 470, values: [76, 91, 107, 122], heading: "γx̂ + β" },
    ];
    groups.forEach(({ x, values, heading }, groupIndex) => {
      label(x, 48, heading, groupIndex === 1 ? 7 : 8);
      line(x - 48, 143, x + 48, 143, colors.line, 1.2);
      values.forEach((y, index) => {
        const offset = groupIndex === 1 ? (index % 2 ? 10 : -10) : (index % 2 ? 18 : -18);
        svg.append(svgElement("circle", {
          cx: x + offset, cy: y, r: 5,
          fill: index === values.length - 1 ? colors.accent : colors.line,
        }));
      });
    });
    line(145, 98, 216, 98, colors.accent, 2.5);
    line(335, 98, 406, 98, colors.accent, 2.5);
    label(280, 169, "BATCH STATISTICS → NORMALIZE → AFFINE TRANSFORM", 8);
    return svg;
  }

  if (concept[1] === "Deep Learning" && title === "Early Stopping") {
    const points = [[78, 123], [138, 104], [198, 83], [258, 69], [318, 60], [378, 56], [438, 54], [498, 52]];
    const validation = [[78, 132], [138, 111], [198, 89], [258, 70], [318, 58], [378, 64], [438, 84], [498, 111]];
    line(62, 145, 520, 145, colors.ink, 1.4);
    line(62, 145, 62, 39, colors.ink, 1.4);
    svg.append(
      svgElement("polyline", { points: points.map(([x, y]) => `${x},${y}`).join(" "), fill: "none", stroke: "#5877df", "stroke-width": 2.5 }),
      svgElement("polyline", { points: validation.map(([x, y]) => `${x},${y}`).join(" "), fill: "none", stroke: "#d15f7c", "stroke-width": 2.5 }),
      svgElement("line", { x1: 318, y1: 42, x2: 318, y2: 145, stroke: "#39a07b", "stroke-width": 2, "stroke-dasharray": "5 3" }),
    );
    label(318, 34, "KEEP BEST CHECKPOINT", 8, "#287858");
    label(170, 159, "TRAIN LOSS", 8, "#405fc8");
    label(252, 159, "VALIDATION LOSS", 8, "#a3455c");
    label(280, 179, "STOP WHEN VALIDATION STOPS IMPROVING", 8);
    return svg;
  }

  if (concept[1] === "Deep Learning" && title === "Learning Rate") {
    label(280, 19, "LEARNING-RATE SCHEDULE CONTROLS UPDATE SIZE", 9);
    line(64, 144, 520, 144, colors.ink, 1.4);
    line(64, 144, 64, 39, colors.ink, 1.4);
    svg.append(
      svgElement("path", { d: "M80 57H190V79H300V101H410V121H500", fill: "none", stroke: colors.accent, "stroke-width": 3, "stroke-linejoin": "round" }),
      svgElement("line", { x1: 64, y1: 80, x2: 520, y2: 80, stroke: colors.line, "stroke-width": 1, "stroke-dasharray": "4 4" }),
    );
    [[80, 57], [190, 57], [190, 79], [300, 79], [300, 101], [410, 101], [410, 121], [500, 121]].forEach(([x, y]) => {
      svg.append(svgElement("circle", { cx: x, cy: y, r: 3.5, fill: colors.accent }));
    });
    label(280, 164, "LARGE EARLY STEPS → SMALLER LATE UPDATES", 8);
    return svg;
  }

  if (concept[1] === "Deep Learning" && title === "Pre-Trained Models") {
    label(280, 19, "REUSE WEIGHTS LEARNED FROM A SOURCE DATASET", 9);
    drawDiagramNode(svg, 24, 64, 112, 52, "SOURCE DATA", colors, { fontSize: 9 });
    drawDiagramNode(svg, 171, 56, 130, 68, "PRE-TRAINED\nMODEL", colors, { fill: colors.fill, fontSize: 9 });
    drawDiagramNode(svg, 367, 64, 112, 52, "NEW TASK", colors, { fontSize: 9 });
    line(138, 90, 165, 90, colors.accent, 2.5);
    line(303, 90, 360, 90, colors.accent, 2.5);
    label(236, 145, "LEARNED REPRESENTATIONS", 8, "#405fc8");
    label(423, 145, "LESS DATA + COMPUTE", 8, "#287858");
    return svg;
  }

  if (concept[1] === "Deep Learning" && title === "Transfer Learning and Fine-Tuning") {
    label(280, 19, "ADAPT A SOURCE MODEL TO A RELATED TASK", 9);
    drawDiagramNode(svg, 25, 65, 110, 50, "SOURCE MODEL", colors, { fontSize: 8 });
    drawDiagramNode(svg, 171, 65, 110, 50, "REUSE FEATURES", colors, { fill: colors.fill, fontSize: 8 });
    drawDiagramNode(svg, 317, 65, 100, 50, "NEW HEAD", colors, { fontSize: 8 });
    drawDiagramNode(svg, 453, 65, 82, 50, "TARGET", colors, { fontSize: 8 });
    line(137, 90, 165, 90, colors.accent, 2.5);
    line(283, 90, 311, 90, colors.accent, 2.5);
    line(419, 90, 447, 90, colors.accent, 2.5);
    line(75, 120, 75, 141, colors.line, 1.5);
    line(75, 141, 364, 141, colors.line, 1.5);
    line(364, 141, 364, 120, colors.line, 1.5);
    label(220, 159, "FREEZE EARLY LAYERS · TRAIN TASK-SPECIFIC OUTPUT", 8);
    return svg;
  }

  if (concept[1] === "Deep Learning" && title === "Fine-Tuning") {
    label(280, 19, "SMALL WEIGHT UPDATES ADAPT A PRE-TRAINED MODEL", 9);
    drawDiagramNode(svg, 32, 63, 130, 52, "PRE-TRAINED\nWEIGHTS", colors, { fill: colors.fill, fontSize: 9 });
    drawDiagramNode(svg, 215, 63, 130, 52, "TARGET\nEXAMPLES", colors, { fontSize: 9 });
    drawDiagramNode(svg, 398, 63, 130, 52, "ADAPTED\nMODEL", colors, { fill: "#e2f4ec", fontSize: 9 });
    line(164, 89, 209, 89, colors.accent, 2.5);
    line(347, 89, 392, 89, colors.accent, 2.5);
    label(280, 143, "LOW LEARNING RATE", 8, "#405fc8");
    svg.append(svgElement("path", { d: "M185 151C230 177 331 177 375 151", fill: "none", stroke: "#39a07b", "stroke-width": 2, "stroke-dasharray": "5 3" }));
    return svg;
  }

  if (concept[1] === "Deep Learning" && title === "CNNs (Convolutional Neural Networks)") {
    label(280, 19, "LOCAL FILTERS BUILD SPATIAL FEATURES", 9);
    svg.append(svgElement("rect", { x: 25, y: 48, width: 82, height: 82, rx: 5, fill: "#fff", stroke: colors.line, "stroke-width": 2 }));
    for (let row = 0; row < 4; row += 1) {
      for (let column = 0; column < 4; column += 1) {
        svg.append(svgElement("rect", {
          x: 33 + column * 17, y: 56 + row * 17, width: 14, height: 14, rx: 2,
          fill: (row + column) % 3 === 0 ? colors.accent : colors.fill,
          stroke: "#fff", "stroke-width": 1,
        }));
      }
    }
    label(66, 146, "IMAGE", 8);
    svg.append(
      svgElement("rect", { x: 135, y: 65, width: 46, height: 46, rx: 4, fill: "#fff", stroke: colors.accent, "stroke-width": 2 }),
      svgElement("path", { d: "M150 65v46m15-46v46M135 80h46m-46 15h46", stroke: colors.line, "stroke-width": 1 }),
    );
    label(158, 127, "SHARED FILTER", 7);
    line(110, 88, 129, 88, colors.accent, 2.5);
    svg.append(
      svgElement("rect", { x: 224, y: 57, width: 57, height: 65, rx: 4, fill: colors.fill, stroke: colors.line, "stroke-width": 2, transform: "translate(8 -5)" }),
      svgElement("rect", { x: 215, y: 62, width: 57, height: 65, rx: 4, fill: "#fff", stroke: colors.accent, "stroke-width": 2 }),
    );
    label(244, 145, "FEATURE MAPS", 7);
    line(184, 88, 208, 88, colors.accent, 2.5);
    drawDiagramNode(svg, 309, 67, 82, 43, "POOL", colors, { fill: colors.fill, fontSize: 9 });
    line(275, 88, 303, 88, colors.accent, 2.5);
    drawDiagramNode(svg, 422, 67, 106, 43, "CLASS SCORES", colors, { fontSize: 8 });
    line(394, 88, 416, 88, colors.accent, 2.5);
    label(280, 174, "CONVOLVE → DOWNSAMPLE → CLASSIFY", 8);
    return svg;
  }

  if (concept[1] === "Deep Learning" && title === "Recurrent Neural Networks (RNNs)") {
    label(280, 19, "ONE RECURRENT CELL UNROLLED THROUGH TIME", 9);
    const steps = [
      { x: 100, time: "t − 1", token: "xₜ₋₁", state: "hₜ₋₁" },
      { x: 280, time: "t", token: "xₜ", state: "hₜ" },
      { x: 460, time: "t + 1", token: "xₜ₊₁", state: "hₜ₊₁" },
    ];
    steps.forEach(({ x, time, token, state }) => {
      label(x, 47, time, 8);
      drawDiagramNode(svg, x - 40, 61, 80, 39, "RNN CELL", colors, { fill: colors.fill, fontSize: 8 });
      drawDiagramNode(svg, x - 34, 128, 68, 28, token, colors, { fontSize: 10 });
      label(x, 118, state, 8, "#287858");
      line(x, 127, x, 102, colors.accent, 1.8);
    });
    line(141, 80, 235, 80, colors.accent, 2.5);
    line(321, 80, 415, 80, colors.accent, 2.5);
    svg.append(
      svgElement("path", { d: "M100 58C118 31 262 31 280 58M280 58C298 31 442 31 460 58", fill: "none", stroke: "#39a07b", "stroke-width": 2, "stroke-dasharray": "5 3" }),
    );
    label(190, 38, "shared weights", 7, "#287858");
    label(370, 38, "shared weights", 7, "#287858");
    label(280, 174, "HIDDEN STATE CARRIES SEQUENCE CONTEXT", 8);
    return svg;
  }

  if (concept[1] === "Deep Learning" && title === "LSTM (Long Short-Term Memory)") {
    label(280, 19, "LSTM CELL · GATED LONG-TERM MEMORY", 9);
    line(40, 60, 516, 60, "#39a07b", 2.5);
    label(280, 48, "CELL STATE cₜ₋₁ → cₜ", 8, "#287858");
    drawDiagramNode(svg, 35, 91, 82, 38, "hₜ₋₁", colors, { fontSize: 10 });
    drawDiagramNode(svg, 142, 91, 74, 38, "FORGET", colors, { fill: colors.fill, fontSize: 8 });
    drawDiagramNode(svg, 238, 91, 74, 38, "INPUT", colors, { fill: colors.fill, fontSize: 8 });
    drawDiagramNode(svg, 334, 91, 74, 38, "OUTPUT", colors, { fill: colors.fill, fontSize: 8 });
    drawDiagramNode(svg, 438, 91, 82, 38, "hₜ", colors, { fontSize: 10 });
    line(118, 110, 136, 110, colors.accent, 2);
    line(217, 110, 232, 110, colors.accent, 2);
    line(313, 110, 328, 110, colors.accent, 2);
    line(409, 110, 432, 110, colors.accent, 2);
    line(179, 91, 179, 65, colors.line, 1.5);
    line(275, 91, 275, 65, colors.line, 1.5);
    line(371, 91, 371, 65, colors.line, 1.5);
    drawDiagramNode(svg, 238, 145, 74, 25, "xₜ", colors, { fontSize: 9 });
    line(275, 143, 275, 133, colors.accent, 1.8);
    label(280, 181, "FORGET · WRITE · READ", 8);
    return svg;
  }

  if (concept[1] === "Deep Learning" && title === "GRU (Gated Recurrent Unit)") {
    label(280, 19, "GRU CELL · UPDATE AND RESET GATES", 9);
    drawDiagramNode(svg, 28, 73, 92, 48, "hₜ₋₁", colors, { fontSize: 10 });
    drawDiagramNode(svg, 28, 132, 92, 30, "xₜ", colors, { fontSize: 10 });
    drawDiagramNode(svg, 165, 65, 92, 42, "RESET rₜ", colors, { fill: colors.fill, fontSize: 8 });
    drawDiagramNode(svg, 165, 121, 92, 42, "UPDATE zₜ", colors, { fill: colors.fill, fontSize: 8 });
    drawDiagramNode(svg, 307, 90, 106, 48, "CANDIDATE h̃ₜ", colors, { fontSize: 8 });
    drawDiagramNode(svg, 455, 90, 78, 48, "hₜ", colors, { fontSize: 10 });
    line(121, 93, 159, 86, colors.accent, 2);
    line(121, 147, 159, 141, colors.accent, 2);
    line(121, 93, 301, 109, colors.line, 1.5);
    line(121, 147, 301, 122, colors.line, 1.5);
    line(258, 85, 301, 109, colors.accent, 1.8);
    line(258, 142, 449, 122, colors.accent, 1.8);
    line(414, 114, 449, 114, colors.accent, 2.5);
    svg.append(svgElement("path", { d: "M74 71C90 36 492 36 494 84", fill: "none", stroke: "#39a07b", "stroke-width": 2, "stroke-dasharray": "5 3" }));
    label(280, 31, "RESET CONTROLS CANDIDATE · UPDATE MIXES OLD + NEW", 7, "#287858");
    label(280, 176, "NO SEPARATE CELL STATE", 8);
    return svg;
  }

  if (concept[1] === "Deep Learning" && title === "Perceptron") {
    label(280, 20, "SINGLE LINEAR THRESHOLD UNIT", 9);
    [["x₁", 50], ["x₂", 89], ["x₃", 128]].forEach(([name, y]) => {
      circleNode(72, y + 22, name, "#fff", 14);
      line(88, y + 22, 220, 92, colors.line, 1.6);
      label(148, y + 10, "w", 7, "#405fc8");
    });
    drawDiagramNode(svg, 220, 66, 100, 52, "Σ wᵢxᵢ + b", colors, { fill: colors.fill, fontSize: 9 });
    line(322, 92, 365, 92, colors.accent, 2.5);
    drawDiagramNode(svg, 369, 66, 82, 52, "STEP", colors, { fontSize: 9 });
    line(453, 92, 483, 92, colors.accent, 2.5);
    circleNode(510, 92, "0/1", "#ffe8ed", 19);
    label(280, 158, "WEIGHTED SUM → THRESHOLD → CLASS", 8);
    return svg;
  }

  if (concept[1] === "Deep Learning" && title === "Deep Learning") {
    label(280, 20, "LEARNED REPRESENTATIONS BECOME MORE ABSTRACT", 9);
    const stages = [
      { x: 22, width: 102, title: "INPUT", sub: "pixels / tokens" },
      { x: 153, width: 102, title: "EARLY LAYERS", sub: "edges / patterns" },
      { x: 284, width: 102, title: "DEEP LAYERS", sub: "rich features" },
      { x: 415, width: 122, title: "PREDICTION", sub: "task output" },
    ];
    stages.forEach(({ x, width, title: stageTitle, sub }, index) => {
      drawDiagramNode(svg, x, 63, width, 54, `${stageTitle} ${sub}`, colors, { fill: index === 2 ? colors.fill : "#fff", fontSize: 8 });
      if (index < stages.length - 1) line(x + width + 2, 90, stages[index + 1].x - 6, 90, colors.accent, 2.4);
    });
    label(280, 153, "STACKED TRANSFORMATIONS LEARN FEATURES FROM DATA", 8);
    return svg;
  }

  if (concept[1] === "Deep Learning" && (title === "Neural Networks" || title === "Multilayer Perceptron (MLP)")) {
    const isMlp = title === "Multilayer Perceptron (MLP)";
    const layerSizes = isMlp ? [3, 4, 3, 2] : [3, 4, 2];
    const left = 78;
    const right = 482;
    const layerX = layerSizes.map((_, index) => left + (right - left) * index / (layerSizes.length - 1));
    const nodes = layerSizes.map((count, layer) =>
      Array.from({ length: count }, (_, index) => ({
        x: layerX[layer],
        y: 57 + index * (82 / Math.max(1, count - 1)),
        layer,
        index,
      })),
    );
    nodes.slice(0, -1).forEach((layer, layerIndex) => {
      layer.forEach((source) => {
        nodes[layerIndex + 1].forEach((destination) => {
          svg.append(svgElement("line", {
            x1: source.x + 9, y1: source.y, x2: destination.x - 9, y2: destination.y,
            stroke: colors.line, "stroke-width": 1.3,
          }));
        });
      });
    });
    nodes.forEach((layer, layerIndex) => {
      layer.forEach(({ x, y }) => {
        svg.append(svgElement("circle", {
          cx: x, cy: y, r: 9,
          fill: layerIndex === 0 ? "#fff" : layerIndex === nodes.length - 1 ? "#ffe8ed" : colors.fill,
          stroke: colors.accent, "stroke-width": 1.8,
        }));
      });
    });
    label(280, 19, isMlp ? "MLP · FULLY CONNECTED LAYERS" : "NETWORK · WEIGHTED UNITS + ACTIVATIONS", 9);
    layerX.forEach((x, index) => label(x, 159, isMlp ? ["INPUT", "DENSE 1", "DENSE 2", "OUTPUT"][index] : ["INPUT", "HIDDEN", "OUTPUT"][index], 7));
    if (isMlp) {
      label(180, 77, "wᵢⱼ", 8, "#405fc8");
      label(280, 176, "WEIGHT wᵢⱼ PER EDGE · BIAS bⱼ PER UNIT", 8);
      label(layerX[1], 43, "+ b", 7, "#a3455c");
      label(layerX[2], 43, "+ b", 7, "#a3455c");
    } else {
      label(280, 179, "LEARNED WEIGHTS CONNECT THE LAYERS", 8);
    }
    return svg;
  }

  if (title === "Data Preparation for Machine Learning") {
    [["RAW DATA", 23], ["CLEAN + ENCODE", 158], ["TRAIN / TEST", 293], ["MODEL INPUT", 428]].forEach(([text, x], index) => {
      drawDiagramNode(svg, x, 67, 110, 50, text, colors, { fill: index === 1 ? colors.fill : "#fff", fontSize: 9 });
      if (index < 3) line(x + 112, 92, x + 138, 92, colors.accent, 2.5);
    });
    label(280, 35, "PREPARE WITH TRAINING DATA ONLY", 9);
    label(280, 145, "FIT TRANSFORMS → APPLY TO HELD-OUT DATA", 9, "#405fc8");
  } else if (title === "Data Mining") {
    [[85, 80], [110, 102], [135, 75], [160, 96], [184, 70], [375, 78], [400, 99], [425, 72], [450, 94]].forEach(([x, y], index) => {
      svg.append(svgElement("circle", { cx: x, cy: y, r: 5, fill: index < 5 ? colors.line : colors.accent, stroke: "#fff", "stroke-width": 1.5 }));
    });
    svg.append(svgElement("ellipse", { cx: 133, cy: 88, rx: 66, ry: 39, fill: "none", stroke: colors.line, "stroke-width": 1.5, "stroke-dasharray": "4 3" }));
    line(218, 91, 329, 91, colors.accent, 2.5);
    drawDiagramNode(svg, 250, 45, 80, 28, "discover", colors, { fontSize: 8 });
    drawDiagramNode(svg, 425, 125, 120, 32, "validate pattern", colors, { fill: colors.fill, fontSize: 8 });
    label(280, 25, "EXPLORE DATA → FIND PATTERNS → CHECK EVIDENCE", 9);
  } else if (title === "Error Rates") {
    label(280, 25, "PREDICTED CLASS", 9);
    label(160, 48, "NEGATIVE", 8);
    label(355, 48, "POSITIVE", 8);
    [["TN", 98, 56, "#e2f4ec"], ["FP", 293, 56, "#ffe8ed"], ["FN", 98, 108, "#fff0d9"], ["TP", 293, 108, "#e8edff"]].forEach(([text, x, y, fill]) => {
      svg.append(svgElement("rect", { x, y, width: 170, height: 45, rx: 6, fill, stroke: colors.line, "stroke-width": 1.5 }));
      label(x + 85, y + 28, text, 12);
    });
    label(47, 82, "ACTUAL −", 8);
    label(47, 135, "ACTUAL +", 8);
    label(280, 169, "ERROR RATE = (FP + FN) / ALL PREDICTIONS", 9);
  } else if (title === "Wrapper-Based Methods") {
    drawDiagramNode(svg, 28, 68, 120, 52, "FEATURE SUBSET", colors, { fontSize: 9 });
    drawDiagramNode(svg, 220, 68, 120, 52, "TRAIN MODEL", colors, { fill: colors.fill, fontSize: 9 });
    drawDiagramNode(svg, 412, 68, 120, 52, "VALIDATE SCORE", colors, { fontSize: 9 });
    line(151, 94, 215, 94, colors.accent, 2.5);
    line(343, 94, 407, 94, colors.accent, 2.5);
    svg.append(svgElement("path", { d: "M472 124C450 163 109 163 88 125", fill: "none", stroke: "#39a07b", "stroke-width": 2, "stroke-dasharray": "5 4" }));
    label(280, 25, "SEARCH SUBSETS USING MODEL PERFORMANCE", 9);
    label(280, 158, "REVISE FEATURES · REPEAT", 8, "#287858");
  } else if (title === "Isolation Forest") {
    const nodes = [[280, 45, "split"], [165, 91, "split"], [395, 91, "split"], [105, 143, "normal"], [225, 143, "normal"], [345, 143, "anomaly"], [455, 143, "normal"]];
    [[280, 45, 165, 91], [280, 45, 395, 91], [165, 91, 105, 143], [165, 91, 225, 143], [395, 91, 345, 143], [395, 91, 455, 143]].forEach(([x1, y1, x2, y2], index) => line(x1, y1, x2, y2, index === 4 ? "#d15f7c" : colors.line, 2.5));
    nodes.forEach(([x, y, text], index) => circleNode(x, y, text, index === 5 ? "#ffe8ed" : "#fff", 20));
    label(280, 22, "RANDOM SPLITS ISOLATE ANOMALIES QUICKLY", 9);
    label(345, 177, "SHORT PATH", 8, "#a3455c");
  } else if (title === "Time-Series Analysis (Sequential Order)") {
    line(68, 145, 520, 145, colors.ink, 1.5);
    line(68, 145, 68, 42, colors.ink, 1.5);
    svg.append(svgElement("path", { d: "M75 119L120 106 165 111 210 83 255 91 300 61 345 74", fill: "none", stroke: colors.accent, "stroke-width": 3 }));
    svg.append(svgElement("path", { d: "M345 74L390 53 435 64 485 38 515 47", fill: "none", stroke: "#39a07b", "stroke-width": 3 }));
    [75, 120, 165, 210, 255, 300, 345, 390, 435, 485, 515].forEach((x, index) => {
      const y = [119, 106, 111, 83, 91, 61, 74, 53, 64, 38, 47][index];
      svg.append(svgElement("circle", { cx: x, cy: y, r: 3.5, fill: index < 7 ? colors.accent : "#39a07b" }));
    });
    line(367, 40, 367, 146, "#d15f7c", 1.5, "4 3");
    label(208, 30, "PAST · TRAIN", 9);
    label(443, 30, "FUTURE · TEST", 9, "#287858");
    label(280, 169, "KEEP OBSERVATIONS IN CHRONOLOGICAL ORDER", 8);
  } else if (title === "Chatbot") {
    svg.append(
      svgElement("rect", { x: 45, y: 54, width: 185, height: 55, rx: 12, fill: "#fff", stroke: colors.line, "stroke-width": 2 }),
      svgElement("path", { d: "M80 109l-12 15 31-15", fill: "#fff", stroke: colors.line, "stroke-width": 2 }),
      svgElement("rect", { x: 330, y: 80, width: 185, height: 55, rx: 12, fill: colors.fill, stroke: colors.line, "stroke-width": 2 }),
      svgElement("path", { d: "M478 135l12 15-31-15", fill: colors.fill, stroke: colors.line, "stroke-width": 2 }),
    );
    label(137, 77, "How can I help?", 10);
    label(137, 95, "USER MESSAGE", 8, "#8490a4");
    label(422, 104, "Let me check that.", 10);
    label(422, 122, "BOT RESPONSE", 8, "#405fc8");
    label(280, 33, "CONTEXT → UNDERSTAND → RESPOND", 9);
    svg.append(svgElement("path", { d: "M236 78c27-32 64-32 90 0", fill: "none", stroke: colors.accent, "stroke-width": 2, "stroke-dasharray": "4 3" }));
  } else if (title === "Retrieval Augmented Generation (RAG)") {
    drawDiagramNode(svg, 22, 68, 112, 48, "QUESTION", colors, { fontSize: 9 });
    drawDiagramNode(svg, 158, 68, 112, 48, "RETRIEVE", colors, { fill: colors.fill, fontSize: 9 });
    drawDiagramNode(svg, 294, 68, 112, 48, "MODEL + SOURCES", colors, { fontSize: 8 });
    drawDiagramNode(svg, 430, 68, 112, 48, "GROUNDED ANSWER", colors, { fontSize: 8 });
    [135, 271, 407].forEach((x) => line(x, 92, x + 18, 92, colors.accent, 2.5));
    drawDiagramNode(svg, 170, 130, 88, 30, "doc A · doc B", colors, { fontSize: 8 });
    line(214, 126, 214, 119, colors.line, 1.5);
    label(280, 30, "RETRIEVE RELEVANT EVIDENCE BEFORE GENERATION", 9);
  } else if (title === "Models and Platforms") {
    drawDiagramNode(svg, 214, 22, 132, 38, "AI PLATFORMS", colors, { fill: colors.fill, fontSize: 9 });
    const models = [["GPT", 74], ["Gemini", 210], ["Claude", 346], ["Qwen", 482]];
    models.forEach(([name, x]) => {
      line(280, 61, x, 91, colors.line, 1.5);
      drawDiagramNode(svg, x - 49, 88, 98, 38, name, colors, { fontSize: 9 });
    });
    label(280, 153, "COMPARE CAPABILITIES · ACCESS · COST · DATA POLICIES", 8);
  } else if (title === "Multimodal AI") {
    const inputs = [["TEXT", 70, 56], ["IMAGE", 70, 120], ["AUDIO", 170, 56], ["VIDEO", 170, 120]];
    inputs.forEach(([name, x, y]) => drawDiagramNode(svg, x, y, 82, 34, name, colors, { fontSize: 8 }));
    inputs.forEach(([, x, y]) => line(x + 84, y + 17, 290, 92, colors.line, 1.5));
    drawDiagramNode(svg, 290, 65, 110, 54, "SHARED MODEL", colors, { fill: colors.fill, fontSize: 9 });
    line(402, 92, 444, 92, colors.accent, 2.5);
    drawDiagramNode(svg, 446, 65, 94, 54, "TEXT + MEDIA", colors, { fontSize: 8 });
    label(280, 30, "COMBINE MORE THAN ONE DATA MODALITY", 9);
  } else if (title === "Big Data") {
    ["DATA", "DATA", "DATA"].forEach((value, index) => drawDiagramNode(svg, 28 + index * 75, 68, 62, 40, value, colors, { fontSize: 7 }));
    [97, 172, 247].forEach((x) => line(x, 88, 276, 88, colors.line, 1.5));
    drawDiagramNode(svg, 277, 59, 114, 58, "DISTRIBUTED\nPROCESSING", colors, { fill: colors.fill, fontSize: 8 });
    line(393, 88, 425, 88, colors.accent, 2.5);
    [0, 1, 2].forEach((index) => drawDiagramNode(svg, 427, 47 + index * 36, 104, 30, `WORKER ${index + 1}`, colors, { fontSize: 8 }));
    label(280, 27, "SCALE ACROSS STORAGE + COMPUTE NODES", 9);
    label(280, 169, "VOLUME · VELOCITY · VARIETY", 8);
  } else if (title === "IoT (Internet of Things)") {
    [["SENSOR", 38], ["DEVICE", 136], ["MACHINE", 234]].forEach(([name, x]) => drawDiagramNode(svg, x, 67, 82, 40, name, colors, { fontSize: 8 }));
    [121, 219, 317].forEach((x) => line(x, 87, x + 25, 87, colors.accent, 2));
    drawDiagramNode(svg, 344, 60, 94, 54, "GATEWAY", colors, { fill: colors.fill, fontSize: 8 });
    line(440, 87, 463, 87, colors.accent, 2);
    drawDiagramNode(svg, 465, 60, 78, 54, "CLOUD", colors, { fontSize: 8 });
    label(280, 29, "CONNECTED DEVICES SEND MEASUREMENTS", 9);
    label(280, 147, "SECURE SENSING → NETWORK → ACTION", 8);
  } else if (title === "Unstructured/Structured Data") {
    drawDiagramNode(svg, 40, 52, 200, 36, "STRUCTURED · TABLE", colors, { fill: colors.fill, fontSize: 9 });
    [["ID", "VALUE"], ["01", "12"], ["02", "18"]].forEach((row, rowIndex) => {
      row.forEach((value, column) => {
        const x = 56 + column * 83;
        const y = 96 + rowIndex * 21;
        svg.append(svgElement("rect", { x, y, width: 78, height: 19, fill: rowIndex === 0 ? "#fff" : "#fff", stroke: colors.line, "stroke-width": 1 }));
        label(x + 39, y + 14, value, 8);
      });
    });
    drawDiagramNode(svg, 320, 52, 200, 36, "UNSTRUCTURED", colors, { fill: colors.fill, fontSize: 9 });
    drawDiagramNode(svg, 326, 100, 84, 36, "TEXT", colors, { fontSize: 8 });
    drawDiagramNode(svg, 422, 100, 84, 36, "IMAGE", colors, { fontSize: 8 });
    drawDiagramNode(svg, 326, 142, 84, 26, "AUDIO", colors, { fontSize: 8 });
    drawDiagramNode(svg, 422, 142, 84, 26, "VIDEO", colors, { fontSize: 8 });
    label(280, 31, "SCHEMA-BASED RECORDS VS FLEXIBLE MEDIA", 9);
  } else if (title === "Overfitting") {
    line(65, 145, 520, 145, colors.ink, 1.5);
    line(65, 145, 65, 35, colors.ink, 1.5);
    const observations = [[90, 112], [150, 79], [210, 112], [270, 52], [330, 107], [390, 65], [450, 120], [500, 72]];
    svg.append(svgElement("path", {
      d: "M90 112C110 80 125 55 150 79S190 139 210 112S245 45 270 52S310 138 330 107S370 44 390 65S430 142 450 120S483 54 500 72",
      fill: "none", stroke: "#d15f7c", "stroke-width": 3,
    }));
    observations.forEach(([cx, cy]) => svg.append(svgElement("circle", { cx, cy, r: 5, fill: "#5877df", stroke: "#fff", "stroke-width": 1.5 })));
    label(280, 22, "CURVE FITS EVERY TRAINING POINT", 9);
    label(280, 166, "PERFECT TRAINING FIT · ALSO LEARNS THE NOISE", 8, "#a3455c");
  } else if (title === "Underfitting") {
    line(65, 145, 520, 145, colors.ink, 1.5);
    line(65, 145, 65, 35, colors.ink, 1.5);
    const observations = [[90, 116], [145, 91], [200, 68], [255, 58], [310, 69], [365, 94], [420, 120], [480, 133]];
    observations.forEach(([cx, cy]) => svg.append(svgElement("circle", { cx, cy, r: 5, fill: "#5877df", stroke: "#fff", "stroke-width": 1.5 })));
    svg.append(svgElement("path", { d: "M82 111L510 88", fill: "none", stroke: "#d15f7c", "stroke-width": 3 }));
    label(280, 22, "DATA HAS A CURVED PATTERN", 9);
    label(280, 166, "SIMPLE LINE MISSES THE OBSERVATIONS", 8, "#a3455c");
  } else if (title === "Augmentation") {
    const tiles = [
      { x: 38, name: "Original", transform: "" },
      { x: 174, name: "Flip", transform: "translate(310 0) scale(-1 1)" },
      { x: 310, name: "Crop", transform: "" },
      { x: 446, name: "Rotate", transform: "rotate(-18 280 88)" },
    ];
    tiles.forEach(({ x, name, transform }, index) => {
      const group = svgElement("g", transform ? { transform } : {});
      group.append(
        svgElement("rect", { x: x - 36, y: 47, width: 72, height: 66, rx: 8, fill: "#fff", stroke: colors.line, "stroke-width": 2 }),
        svgElement("circle", { cx: x - 12, cy: 68, r: 8, fill: colors.accent }),
        svgElement("path", { d: `M${x - 26} 103l18-20 11 12 9-9 16 17z`, fill: colors.fill, stroke: colors.accent, "stroke-width": 1.5 }),
      );
      if (index === 2) group.append(svgElement("rect", { x: x - 20, y: 60, width: 42, height: 38, fill: "none", stroke: "#d15f7c", "stroke-width": 2, "stroke-dasharray": "4 3" }));
      svg.append(group);
      label(x, 137, name, 9);
    });
    [110, 246, 382].forEach((x) => line(x, 80, x + 22, 80, colors.accent, 2));
    label(280, 23, "ONE EXAMPLE → LABEL-PRESERVING VARIATIONS", 9);
  } else if (title === "Sorting Algorithms") {
    const before = [4, 1, 5, 2, 3];
    const after = [...before].sort((a, b) => a - b);
    const drawBars = (values, startX, color) => values.forEach((value, index) => {
      const height = value * 13;
      svg.append(svgElement("rect", { x: startX + index * 36, y: 139 - height, width: 25, height, rx: 4, fill: color }));
      label(startX + index * 36 + 12, 155, String(value), 9);
    });
    label(142, 35, "UNSORTED", 9);
    label(415, 35, "SORTED", 9);
    drawBars(before, 58, colors.line);
    drawBars(after, 330, colors.accent);
    line(245, 91, 300, 91, colors.accent, 3);
    label(272, 78, "compare", 8);
  } else if (title === "Stack and Queue") {
    label(150, 31, "STACK · LIFO", 10);
    label(410, 31, "QUEUE · FIFO", 10);
    ["A", "B", "C"].forEach((value, index) => {
      const y = 52 + index * 30;
      svg.append(svgElement("rect", { x: 111, y, width: 78, height: 25, rx: 4, fill: index === 0 ? colors.fill : "#fff", stroke: colors.line, "stroke-width": 1.5 }));
      label(150, y + 17, value, 10);
    });
    line(150, 49, 150, 37, "#d15f7c", 2);
    label(150, 169, "push / pop", 8);
    ["A", "B", "C"].forEach((value, index) => {
      const x = 312 + index * 62;
      svg.append(svgElement("rect", { x, y: 82, width: 52, height: 32, rx: 4, fill: index === 0 ? colors.fill : "#fff", stroke: colors.line, "stroke-width": 1.5 }));
      label(x + 26, 102, value, 10);
    });
    line(307, 98, 292, 98, "#d15f7c", 2);
    line(505, 98, 520, 98, "#39a07b", 2);
    label(410, 137, "dequeue ←       → enqueue", 8);
  } else if (title === "Linked List") {
    const xs = [83, 207, 331, 455];
    xs.forEach((x, index) => {
      svg.append(svgElement("rect", { x: x - 34, y: 65, width: 68, height: 48, rx: 7, fill: index === 0 ? colors.fill : "#fff", stroke: colors.line, "stroke-width": 2 }));
      label(x, 93, [12, 27, 35, "∅"][index], 11);
      if (index < xs.length - 1) {
        line(x + 36, 89, xs[index + 1] - 43, 89, colors.accent, 2.5);
        svg.append(svgElement("path", { d: `M${xs[index + 1] - 48} 84l6 5-6 5`, fill: "none", stroke: colors.accent, "stroke-width": 2 }));
      }
    });
    xs.forEach((x, index) => label(x, 132, index === 0 ? "head" : `node ${index}`, 8));
    label(280, 31, "VALUE + NEXT POINTER", 9);
  } else if (title === "Array") {
    const values = [14, 8, 23, 5, 17];
    values.forEach((value, index) => {
      const x = 60 + index * 90;
      svg.append(svgElement("rect", {
        x, y: 70, width: 76, height: 48, rx: 5,
        fill: index === 2 ? colors.fill : "#fff",
        stroke: index === 2 ? colors.accent : colors.line,
        "stroke-width": index === 2 ? 2.5 : 1.5,
      }));
      label(x + 38, 101, String(value), 11);
      label(x + 38, 56, String(index), 9);
    });
    label(280, 30, "CONTIGUOUS VALUES · ZERO-BASED INDEX", 9);
    label(280, 145, "READ ANY INDEX DIRECTLY", 9);
  } else if (title === "Binary Search Tree" || title === "AVL Tree" || title === "Recursion" || title === "Backtracking") {
    if (title === "Binary Search Tree") {
      const nodes = [[280, 48, "8"], [166, 103, "3"], [394, 103, "10"], [109, 153, "1"], [223, 153, "6"], [451, 153, "14"]];
      [[280, 48, 166, 103], [280, 48, 394, 103], [166, 103, 109, 153], [166, 103, 223, 153], [394, 103, 451, 153]].forEach((edge) => line(...edge));
      nodes.forEach(([x, y, value]) => circleNode(x, y, value, y === 48 ? colors.fill : "#fff", 16));
      label(280, 23, "LEFT < PARENT < RIGHT", 9);
    } else if (title === "AVL Tree") {
      const nodes = [[280, 48, "30"], [166, 103, "20"], [394, 103, "40"], [109, 153, "10"], [223, 153, "25"], [337, 153, "35"], [451, 153, "50"]];
      [[280, 48, 166, 103], [280, 48, 394, 103], [166, 103, 109, 153], [166, 103, 223, 153], [394, 103, 337, 153], [394, 103, 451, 153]].forEach((edge) => line(...edge));
      nodes.forEach(([x, y, value]) => circleNode(x, y, value, y === 48 ? colors.fill : "#fff", 15));
      label(280, 22, "BALANCE FACTOR −1, 0, OR +1", 9);
    } else if (title === "Recursion") {
      const nodes = [[280, 42, "f(n)"], [166, 93, "f(n−1)"], [394, 93, "f(n−1)"], [109, 145, "base"], [223, 145, "return"], [337, 145, "base"], [451, 145, "return"]];
      [[280, 42, 166, 93], [280, 42, 394, 93], [166, 93, 109, 145], [166, 93, 223, 145], [394, 93, 337, 145], [394, 93, 451, 145]].forEach((edge) => line(...edge));
      nodes.forEach(([x, y, value], index) => circleNode(x, y, value, index > 2 ? colors.fill : "#fff", 18));
      label(280, 22, "CALL SMALLER CASES → RETURN TO CALLER", 9);
    } else {
      const nodes = [[280, 40, "start"], [160, 94, "A"], [400, 94, "B"], [100, 148, "ok"], [220, 148, "reject"], [340, 148, "ok"], [460, 148, "ok"]];
      [[280, 40, 160, 94], [280, 40, 400, 94], [160, 94, 100, 148], [160, 94, 220, 148], [400, 94, 340, 148], [400, 94, 460, 148]].forEach((edge) => line(...edge, colors.line, 2));
      nodes.forEach(([x, y, value], index) => circleNode(x, y, value, index === 4 ? "#ffe8ed" : "#fff", 18));
      svg.append(svgElement("path", { d: "M220 125C260 108 260 91 240 88", fill: "none", stroke: "#d15f7c", "stroke-width": 2, "stroke-dasharray": "4 3" }));
      label(280, 22, "PRUNE INVALID CHOICES · BACKTRACK", 9);
    }
  } else if (title === "Hash Table") {
    drawDiagramNode(svg, 35, 65, 110, 46, "key: 'cat'", colors, { fontSize: 9 });
    drawDiagramNode(svg, 200, 65, 110, 46, "hash(key)", colors, { fill: colors.fill, fontSize: 9 });
    line(148, 88, 194, 88, colors.accent, 2.5);
    label(370, 39, "BUCKETS", 9);
    [0, 1, 2, 3].forEach((index) => {
      const y = 48 + index * 30;
      svg.append(svgElement("rect", { x: 344, y, width: 46, height: 25, rx: 3, fill: index === 2 ? colors.fill : "#fff", stroke: colors.line, "stroke-width": 1.5 }));
      label(367, y + 17, String(index), 9);
    });
    line(310, 88, 339, 108, colors.accent, 2);
    drawDiagramNode(svg, 420, 91, 105, 28, "'cat' → value", colors, { fontSize: 8, radius: 5 });
    drawDiagramNode(svg, 420, 130, 105, 28, "'dog' → value", colors, { fontSize: 8, radius: 5 });
    line(391, 120, 415, 105, colors.accent, 2);
    line(472, 120, 472, 125, colors.line, 1.5);
    label(472, 174, "COLLISION CHAIN", 7);
  } else if (title === "Binary Search") {
    const values = [3, 7, 11, 18, 24, 31, 42];
    values.forEach((value, index) => {
      const x = 34 + index * 70;
      const active = index >= 2 && index <= 5;
      svg.append(svgElement("rect", { x, y: 77, width: 60, height: 43, rx: 5, fill: index === 4 ? colors.fill : active ? "#fff" : "#edf0f5", stroke: index === 4 ? colors.accent : colors.line, "stroke-width": index === 4 ? 2.5 : 1 }));
      label(x + 30, 104, String(value), 10);
      label(x + 30, 138, String(index), 8);
    });
    line(344, 60, 344, 73, "#d15f7c", 2);
    label(344, 49, "mid = 4", 9, "#a3455c");
    label(280, 25, "TARGET 24 · KEEP THE HALF THAT CAN CONTAIN IT", 9);
  } else if (title === "Greedy") {
    const activities = [
      { x: 70, y: 57, width: 130, name: "A", selected: true },
      { x: 130, y: 98, width: 120, name: "B", selected: false },
      { x: 220, y: 57, width: 110, name: "C", selected: true },
      { x: 300, y: 98, width: 125, name: "D", selected: false },
      { x: 375, y: 57, width: 110, name: "E", selected: true },
    ];
    activities.forEach(({ x, y, width, name, selected }) => {
      svg.append(svgElement("rect", { x, y, width, height: 25, rx: 5, fill: selected ? colors.fill : "#fff", stroke: selected ? colors.accent : colors.line, "stroke-width": selected ? 2 : 1.5 }));
      label(x + width / 2, y + 17, selected ? `✓ ${name}` : name, 9, selected ? colors.ink : "#8490a4");
    });
    line(55, 144, 505, 144, colors.ink, 1.5);
    [55, 145, 235, 325, 415, 505].forEach((x, index) => label(x, 160, String(index), 8));
    label(280, 30, "SELECT THE NEXT COMPATIBLE ACTIVITY", 9);
  } else if (title === "Divide and Conquer") {
    drawDiagramNode(svg, 215, 25, 130, 34, "[8, 3, 6, 2]", colors, { fill: colors.fill, fontSize: 9 });
    drawDiagramNode(svg, 75, 82, 130, 34, "[8, 3]", colors, { fontSize: 9 });
    drawDiagramNode(svg, 355, 82, 130, 34, "[6, 2]", colors, { fontSize: 9 });
    line(245, 60, 150, 77);
    line(315, 60, 410, 77);
    ["[3, 8]", "[2, 6]"].forEach((text, index) => {
      const x = index === 0 ? 75 : 355;
      drawDiagramNode(svg, x, 139, 130, 30, text, colors, { fill: colors.fill, fontSize: 9 });
      line(x + 65, 117, x + 65, 135, colors.accent, 2);
    });
    label(280, 128, "SORT → COMBINE", 8);
  } else if (title === "Dynamic Programming") {
    const values = ["1", "1", "2", "3", "5", "8"];
    values.forEach((value, index) => {
      const x = 62 + index * 74;
      svg.append(svgElement("rect", { x, y: 78, width: 58, height: 52, rx: 5, fill: index > 3 ? colors.fill : "#fff", stroke: colors.line, "stroke-width": 1.5 }));
      label(x + 29, 100, `F${index}`, 8);
      label(x + 29, 119, value, 11);
    });
    label(280, 40, "F(n) = F(n−1) + F(n−2)", 11);
    label(280, 154, "STORE EACH SUBPROBLEM RESULT ONCE", 9);
  } else if (title === "Graph Theory") {
    const nodes = [[100, 69, "A"], [235, 45, "B"], [392, 69, "C"], [164, 135, "D"], [355, 137, "E"], [485, 130, "F"]];
    [[0, 1], [1, 2], [0, 3], [3, 1], [1, 4], [4, 2], [4, 5], [3, 4]].forEach(([a, b]) => {
      line(nodes[a][0], nodes[a][1], nodes[b][0], nodes[b][1], colors.line, 2.5);
    });
    nodes.forEach(([x, y, value], index) => circleNode(x, y, value, index === 1 ? colors.fill : "#fff", 18));
    label(280, 23, "VERTICES CONNECTED BY EDGES", 9);
  } else if (title === "Normal Distribution") {
    line(65, 145, 515, 145, colors.ink, 1.5);
    svg.append(svgElement("path", { d: "M75 143C145 140 175 125 205 87C232 51 254 36 280 34C306 36 328 51 355 87C385 125 415 140 505 143", fill: "none", stroke: colors.accent, "stroke-width": 3 }));
    line(280, 34, 280, 145, "#d15f7c", 1.5, "4 3");
    line(205, 87, 205, 145, colors.line, 1.5, "3 3");
    line(355, 87, 355, 145, colors.line, 1.5, "3 3");
    label(280, 24, "SYMMETRIC BELL CURVE", 9);
    label(205, 162, "μ − σ", 8);
    label(280, 162, "μ", 9);
    label(355, 162, "μ + σ", 8);
  } else if (title === "Poisson Distribution") {
    const heights = [16, 40, 73, 92, 82, 60, 38, 21, 11];
    line(62, 145, 515, 145, colors.ink, 1.5);
    heights.forEach((height, index) => {
      const x = 85 + index * 47;
      svg.append(svgElement("rect", { x, y: 145 - height, width: 30, height, rx: 3, fill: index === 3 ? colors.accent : colors.fill, stroke: colors.line, "stroke-width": 1 }));
      label(x + 15, 160, String(index), 8);
    });
    label(280, 24, "DISCRETE EVENT COUNTS · RATE λ = 3", 9);
    label(230, 65, "P(X = k)", 9);
  } else if (title === "Bernoulli Distribution") {
    line(100, 145, 460, 145, colors.ink, 1.5);
    const bars = [{ x: 180, height: 64, outcome: "0 · failure", probability: "1 − p" }, { x: 340, height: 96, outcome: "1 · success", probability: "p" }];
    bars.forEach(({ x, height, outcome, probability }, index) => {
      svg.append(svgElement("rect", { x, y: 145 - height, width: 72, height, rx: 5, fill: index ? colors.accent : colors.fill, stroke: colors.line, "stroke-width": 1.5 }));
      label(x + 36, 145 - height - 10, probability, 10);
      label(x + 36, 163, outcome, 9);
    });
    label(280, 24, "ONE TRIAL · TWO POSSIBLE OUTCOMES", 9);
  } else if (title === "AdaBoost" || title.includes("Gradient Boosting")) {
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
    [44, 68, 92, 116].forEach((h,i)=>{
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
      [[190, 82, "#5877df"], [348, 105, "#d15f7c"], [255, 126, "#39a07b"]].forEach(([cx, cy, color]) => {
        svg.append(
          svgElement("circle", { cx, cy, r: 46, fill: color, opacity: ".07", stroke: color, "stroke-width": 1.5, "stroke-dasharray": "4 3" }),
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
      const centers = [95, 280, 465];
      centers.forEach((x, i) => {
        drawDiagramNode(svg, x - 55, 42, 110, 32, `Sample ${i + 1}`, colors, { fill: i === 1 ? colors.fill : "#fff", fontSize: 8, radius: 6 });
        drawDiagramNode(svg, x - 55, 91, 110, 32, `Tree ${i + 1}`, colors, { fontSize: 8, radius: 6 });
        svg.append(svgElement("path", { d: `M${x} 75v12m-5-5 5 5 5-5`, fill: "none", stroke: colors.accent, "stroke-width": 2 }));
      });
      svg.append(svgElement("path", { d: "M95 124C120 146 205 146 245 146M280 124v17M465 124C440 146 355 146 315 146", fill: "none", stroke: colors.line, "stroke-width": 1.5, "stroke-dasharray": "4 3" }));
      drawDiagramNode(svg, 210, 145, 140, 27, "Weighted vote", colors, { fill: "#fff", fontSize: 8, radius: 6 });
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
    } else if(title==="Stochastic Gradient Descent (SGD)") {
      svg.append(
        svgElement("path",{d:"M55 150H520M55 150V35",fill:"none",stroke:colors.ink,"stroke-width":1.5}),
        svgElement("ellipse",{cx:322,cy:94,rx:160,ry:58,fill:"none",stroke:colors.line,"stroke-width":1.5}),
        svgElement("ellipse",{cx:322,cy:94,rx:112,ry:40,fill:"none",stroke:colors.line,"stroke-width":1.5}),
        svgElement("ellipse",{cx:322,cy:94,rx:62,ry:22,fill:"none",stroke:colors.line,"stroke-width":1.5}),
        svgElement("path",{d:"M94 53l78 48 61-28 43 29 31-15 17 10",fill:"none",stroke:"#d15f7c","stroke-width":2.5,"stroke-linecap":"round","stroke-linejoin":"round"}),
        svgElement("circle",{cx:94,cy:53,r:5,fill:colors.accent}),
        svgElement("circle",{cx:172,cy:101,r:5,fill:colors.accent}),
        svgElement("circle",{cx:233,cy:73,r:5,fill:colors.accent}),
        svgElement("circle",{cx:276,cy:102,r:5,fill:colors.accent}),
        svgElement("circle",{cx:307,cy:87,r:5,fill:"#39a07b"}),
        svgElement("text",{x:280,y:20,fill:colors.ink,"text-anchor":"middle","font-size":9,"font-family":"sans-serif","font-weight":800},"STOCHASTIC · ONE EXAMPLE PER UPDATE"),
        svgElement("text",{x:322,y:124,fill:"#287858","text-anchor":"middle","font-size":8,"font-family":"sans-serif","font-weight":700},"LOWER LOSS"),
      );
    } else if(title==="Mini-Batch Gradient Descent") {
      svg.append(
        svgElement("text",{x:114,y:24,fill:colors.ink,"text-anchor":"middle","font-size":9,"font-family":"sans-serif","font-weight":800},"MINI-BATCH"),
        svgElement("rect",{x:48,y:43,width:132,height:76,rx:7,fill:"#fff",stroke:colors.line,"stroke-width":1.5}),
      );
      for(let index=0;index<6;index+=1) {
        const x=60+(index%3)*38;
        const y=54+Math.floor(index/3)*31;
        svg.append(svgElement("rect",{x,y,width:28,height:22,rx:3,fill:index<3?colors.fill:"#fff",stroke:index<3?colors.accent:colors.line,"stroke-width":1.2}));
      }
      svg.append(
        svgElement("path",{d:"M186 81h38m-9-8 9 8-9 8",fill:"none",stroke:colors.accent,"stroke-width":2.5}),
        svgElement("text",{x:205,y:68,fill:colors.ink,"text-anchor":"middle","font-size":7,"font-family":"sans-serif","font-weight":700},"AVERAGE"),
        svgElement("path",{d:"M260 145C305 138 318 58 362 74S420 130 500 45",fill:"none",stroke:colors.accent,"stroke-width":3}),
        svgElement("circle",{cx:280,cy:133,r:5,fill:colors.accent}),
        svgElement("circle",{cx:360,cy:74,r:5,fill:colors.accent}),
        svgElement("circle",{cx:438,cy:105,r:5,fill:colors.accent}),
        svgElement("circle",{cx:500,cy:45,r:6,fill:"#39a07b"}),
        svgElement("line",{x1:238,y1:145,x2:520,y2:145,stroke:colors.ink,"stroke-width":1.2}),
        svgElement("text",{x:392,y:20,fill:colors.ink,"text-anchor":"middle","font-size":9,"font-family":"sans-serif","font-weight":800},"SMOOTHER STEPS TOWARD MINIMUM"),
        svgElement("text",{x:280,y:176,fill:colors.ink,"text-anchor":"middle","font-size":8,"font-family":"sans-serif","font-weight":700},"AVERAGE GRADIENTS FROM A SMALL BATCH"),
      );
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
    if (concept[0] === "Naive Bayes") {
      label(280, 19, "CONDITIONAL INDEPENDENCE MAKES CLASS LIKELIHOODS TRACTABLE", 7);
      ["FREE", "OFFER", "WIN"].forEach((word, index) => {
        drawDiagramNode(svg, 30 + index * 64, 69, 58, 31, word, colors, { fill: index === 1 ? colors.fill : "#fff", fontSize: 7, radius: 5 });
      });
      label(135, 122, "FEATURES", 7);
      line(229, 85, 270, 85, colors.accent, 2.2);
      drawDiagramNode(svg, 278, 54, 112, 62, "P(class | words)", colors, { fill: colors.fill, fontSize: 8 });
      svg.append(
        svgElement("rect", { x: 410, y: 62, width: 110, height: 14, rx: 5, fill: "#fff", stroke: colors.line, "stroke-width": 1 }),
        svgElement("rect", { x: 410, y: 62, width: 88, height: 14, rx: 5, fill: colors.accent }),
        svgElement("rect", { x: 410, y: 91, width: 110, height: 14, rx: 5, fill: "#fff", stroke: colors.line, "stroke-width": 1 }),
        svgElement("rect", { x: 410, y: 91, width: 22, height: 14, rx: 5, fill: colors.line }),
      );
      label(465, 57, "SPAM 0.80", 7);
      label(465, 123, "OTHER 0.20", 7);
      label(280, 159, "PRIOR × FEATURE LIKELIHOODS → CLASS POSTERIOR", 8);
    } else if (concept[0] === "Probability") {
      label(280, 19, "PROBABILITY IS THE SHARE OF POSSIBLE OUTCOMES THAT ARE FAVORABLE", 7);
      const outcomes = ["HHH", "HHT", "HTH", "THH", "HTT", "THT", "TTH", "TTT"];
      outcomes.forEach((outcome, index) => {
        const x = 43 + (index % 4) * 70;
        const y = 41 + Math.floor(index / 4) * 43;
        const favorable = index > 0 && index < 4;
        svg.append(svgElement("rect", { x, y, width: 60, height: 31, rx: 5, fill: favorable ? colors.fill : "#fff", stroke: favorable ? colors.accent : colors.line, "stroke-width": favorable ? 1.8 : 1 }));
        label(x + 30, y + 20, outcome, 8);
      });
      label(420, 58, "EVENT", 8, "#405fc8");
      label(420, 83, "3 FAVORABLE", 7);
      label(420, 105, "8 TOTAL", 7);
      svg.append(
        svgElement("rect", { x: 344, y: 124, width: 152, height: 14, rx: 7, fill: "#fff", stroke: colors.line, "stroke-width": 1 }),
        svgElement("rect", { x: 344, y: 124, width: 57, height: 14, rx: 7, fill: colors.accent }),
      );
      label(420, 159, "P(2 HEADS) = 3 / 8", 9);
    } else {
      label(280, 19, "UPDATE A HYPOTHESIS WHEN NEW EVIDENCE ARRIVES", 8);
      svg.append(
        svgElement("rect", { x: 39, y: 42, width: 482, height: 77, rx: 10, fill: "#fff", stroke: colors.line, "stroke-width": 1.5 }),
        svgElement("text", { x: 280, y: 89, fill: colors.ink, "text-anchor": "middle", "font-size": 20, "font-family": "serif", "font-weight": 700 }, "P(H | E) = P(E | H) · P(H) / P(E)"),
      );
      [["PRIOR", "P(H)"], ["LIKELIHOOD", "P(E|H)"], ["EVIDENCE", "P(E)"], ["POSTERIOR", "P(H|E)"]].forEach(([name, value], index) => {
        const x = 23 + index * 132;
        drawDiagramNode(svg, x, 135, 118, 34, `${name}: ${value}`, colors, { fill: index === 3 ? colors.fill : "#fff", fontSize: 7, radius: 5 });
      });
    }
  } else if (concept[3] === "compare") {
    if (concept[0] === "AGI, ASI, and ANI") {
      label(280, 19, "INTELLIGENCE SCOPE: TASK-SPECIFIC → GENERAL → HYPOTHETICAL SUPERINTELLIGENCE", 7);
      [[24, "ANI", "TASK-SPECIFIC"], [202, "AGI", "GENERAL"], [380, "ASI", "HYPOTHETICAL"]].forEach(([x, name, subtitle]) => {
        svg.append(svgElement("rect", { x, y: 38, width: 156, height: 118, rx: 9, fill: "#fff", stroke: colors.line, "stroke-width": 1.5 }));
        label(x + 78, 57, name, 11, colors.accent);
        label(x + 78, 148, subtitle, 7);
      });
      svg.append(
        svgElement("circle", { cx: 102, cy: 98, r: 27, fill: "none", stroke: colors.line, "stroke-width": 2 }),
        svgElement("circle", { cx: 102, cy: 98, r: 16, fill: "none", stroke: colors.accent, "stroke-width": 2 }),
        svgElement("circle", { cx: 102, cy: 98, r: 5, fill: colors.accent }),
        svgElement("path", { d: "M280 98 246 79m34 19 34-19m-34 19-34 20m34-20 34 20", fill: "none", stroke: colors.line, "stroke-width": 1.7 }),
        svgElement("circle", { cx: 280, cy: 98, r: 13, fill: colors.fill, stroke: colors.accent, "stroke-width": 2 }),
        svgElement("circle", { cx: 246, cy: 79, r: 6, fill: colors.accent }),
        svgElement("circle", { cx: 314, cy: 79, r: 6, fill: colors.accent }),
        svgElement("circle", { cx: 246, cy: 118, r: 6, fill: colors.accent }),
        svgElement("circle", { cx: 314, cy: 118, r: 6, fill: colors.accent }),
        svgElement("line", { x1: 393, y1: 133, x2: 523, y2: 133, stroke: colors.ink, "stroke-width": 1.2 }),
        svgElement("line", { x1: 393, y1: 101, x2: 523, y2: 101, stroke: "#d15f7c", "stroke-width": 1.5, "stroke-dasharray": "4 3" }),
      );
      [[401, 21], [429, 38], [457, 55], [485, 72]].forEach(([x, height]) => {
        svg.append(svgElement("rect", { x, y: 133 - height, width: 19, height, rx: 3, fill: colors.accent }));
      });
      label(520, 97, "HUMAN", 6, "#a3455c");
      label(280, 173, "ANI EXISTS TODAY; AGI / ASI ARE HYPOTHETICAL", 7);
    } else if(concept[0].includes("Underfitting")||concept[0].includes("Overfitting")||concept[0].includes("Bias-Variance")) {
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
    } else if(concept[0].includes("Feature")||concept[0].includes("Class")||concept[0].includes("Imbalanced")) {
      [85,190,295,400].forEach((x,i)=>{
        const h=[42,78,108,58][i];
        svg.append(
          svgElement("rect",{x,y:145-h,width:72,height:h,rx:5,fill:i===2?colors.accent:colors.line}),
          svgElement("text",{x:x+36,y:162,fill:colors.ink,"text-anchor":"middle","font-size":8,"font-family":"sans-serif","font-weight":700},["A","B","C","D"][i]),
          svgElement("text",{x:x+36,y:138-h,fill:colors.ink,"text-anchor":"middle","font-size":9,"font-family":"sans-serif","font-weight":800},["42","78","108","58"][i]),
        );
      });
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
      [[61, 93], [83, 72], [105, 108], [127, 82], [149, 101], [171, 67]].forEach(([x, y]) => {
        svg.append(svgElement("circle", { cx: x, cy: y, r: 5, fill: colors.accent, stroke: "#fff", "stroke-width": 1.5 }));
      });
      svg.append(svgElement("line", { x1: 48, y1: 127, x2: 183, y2: 127, stroke: colors.ink, "stroke-width": 1.5 }));
      svg.append(svgElement("text", { x: 115, y: 151, fill: colors.ink, "text-anchor": "middle", "font-size": 9, "font-family": "sans-serif", "font-weight": 700 }, "SAMPLE"));
      svg.append(svgElement("path", { d: "M186 92h34m-8-7 8 7-8 7", fill: "none", stroke: colors.accent, "stroke-width": 2.5 }));
      drawDiagramNode(svg, 224, 67, 116, 50, "estimate θ̂", colors, { fill: colors.fill, fontSize: 10 });
      svg.append(svgElement("path", { d: "M342 92h24m-8-7 8 7-8 7", fill: "none", stroke: colors.accent, "stroke-width": 2.5 }));
      svg.append(
        svgElement("line", { x1: 382, y1: 92, x2: 520, y2: 92, stroke: colors.accent, "stroke-width": 4, "stroke-linecap": "round" }),
        svgElement("line", { x1: 382, y1: 77, x2: 382, y2: 107, stroke: colors.ink, "stroke-width": 2 }),
        svgElement("line", { x1: 520, y1: 77, x2: 520, y2: 107, stroke: colors.ink, "stroke-width": 2 }),
        svgElement("circle", { cx: 454, cy: 92, r: 8, fill: "#d15f7c", stroke: "#fff", "stroke-width": 2 }),
      );
      svg.append(
        svgElement("text", { x: 382, y: 126, fill: colors.ink, "text-anchor": "middle", "font-size": 8, "font-family": "sans-serif" }, "lower"),
        svgElement("text", { x: 454, y: 126, fill: "#a3455c", "text-anchor": "middle", "font-size": 8, "font-family": "sans-serif", "font-weight": 700 }, "estimate"),
        svgElement("text", { x: 520, y: 126, fill: colors.ink, "text-anchor": "middle", "font-size": 8, "font-family": "sans-serif" }, "upper"),
        svgElement("text", { x: 451, y: 150, fill: colors.ink, "text-anchor": "middle", "font-size": 9, "font-family": "sans-serif", "font-weight": 700 }, "CONFIDENCE INTERVAL"),
        svgElement("text", { x: 280, y: 24, fill: colors.ink, "text-anchor": "middle", "font-size": 9, "font-family": "sans-serif", "font-weight": 800 }, "SAMPLE DATA → POINT ESTIMATE + UNCERTAINTY"),
      );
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
    } else if(title==="Supervised Learning") {
      const drawTrainingTable=(x,heading,columns,rows)=>{
        const widths=[57,57,89];
        label(x+101,28,heading,9);
        let columnX=x;
        columns.forEach((column,index)=>{
          svg.append(svgElement("rect",{x:columnX,y:39,width:widths[index],height:24,fill:colors.fill,stroke:colors.line,"stroke-width":1}));
          label(columnX+widths[index]/2,55,column,7);
          columnX+=widths[index];
        });
        rows.forEach((row,rowIndex)=> {
          let cellX=x;
          row.forEach((value,columnIndex)=>{
            svg.append(svgElement("rect",{x:cellX,y:63+rowIndex*23,width:widths[columnIndex],height:23,fill:"#fff",stroke:colors.line,"stroke-width":1}));
            label(cellX+widths[columnIndex]/2,78+rowIndex*23,value,8);
            cellX+=widths[columnIndex];
          });
        });
      };
      drawTrainingTable(27,"CLASSIFICATION",["HRS","PRACTICE","PASS?"],[["2","No","No"],["4","Yes","Yes"],["6","Yes","Yes"]]);
      drawTrainingTable(304,"REGRESSION",["HRS","PRACTICE","SCORE"],[["2","No","55.2"],["4","Yes","74.8"],["6","Yes","88.1"]]);
      label(128,160,"PREDICT A CATEGORY",8,"#405fc8");
      label(405,160,"PREDICT A NUMBER",8,"#a3455c");
      label(280,178,"FEATURES + KNOWN TARGETS",8);
    } else if(title==="Unsupervised Learning") {
      svg.append(
        svgElement("rect",{x:28,y:43,width:224,height:112,rx:9,fill:"#fff",stroke:colors.line,"stroke-width":1.5}),
        svgElement("rect",{x:308,y:43,width:224,height:112,rx:9,fill:"#fff",stroke:colors.line,"stroke-width":1.5}),
        svgElement("text",{x:140,y:32,fill:colors.ink,"text-anchor":"middle","font-size":9,"font-family":"sans-serif","font-weight":800},"RAW · UNLABELED"),
        svgElement("text",{x:420,y:32,fill:colors.ink,"text-anchor":"middle","font-size":9,"font-family":"sans-serif","font-weight":800},"DISCOVERED GROUPS"),
      );
      const unlabeledPoints=[[65,72],[84,91],[104,66],[118,103],[145,80],[166,122],[190,68],[214,97],[76,129],[132,59],[177,92],[225,128]];
      unlabeledPoints.forEach(([x,y])=>svg.append(svgElement("circle",{cx:x,cy:y,r:5,fill:"#9aa4b4",stroke:"#fff","stroke-width":1.5})));
      svg.append(svgElement("path",{d:"M260 99h32m-9-8 9 8-9 8",fill:"none",stroke:colors.accent,"stroke-width":2.5,"stroke-linecap":"round","stroke-linejoin":"round"}));
      const clusters=[
        {color:"#5877df",points:[[345,76],[362,88],[378,67],[390,96]]},
        {color:"#d15f7c",points:[[430,68],[449,84],[466,65],[480,96]]},
        {color:"#39a07b",points:[[360,125],[380,113],[399,134],[418,119]]},
      ];
      clusters.forEach(({color,points},index)=>{
        points.forEach(([cx,cy])=>svg.append(svgElement("circle",{cx,cy,r:5,fill:color,stroke:"#fff","stroke-width":1.5})));
        svg.append(svgElement("text",{x:index===1?455: index===0?368:389,y:index===1?108: index===0?107:149,fill:color,"text-anchor":"middle","font-size":7,"font-family":"sans-serif","font-weight":800},`GROUP ${String.fromCharCode(65+index)}`));
      });
      svg.append(svgElement("text",{x:280,y:177,fill:colors.ink,"text-anchor":"middle","font-size":9,"font-family":"sans-serif","font-weight":800},"FIND STRUCTURE WITHOUT TARGET LABELS"));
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
  const standalonePlayground = standalonePlaygrounds[page];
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
  elements.dataStructuresScreen.hidden = page !== "data-structures";
  elements.dataVisualizationScreen.hidden = page !== "data-visualization";
  elements.sortingAlgorithmsScreen.hidden = page !== "sorting-algorithms";
  elements.eightPuzzleScreen.hidden = page !== "8-puzzle";
  elements.standalonePlaygroundScreen.hidden = !standalonePlayground;
  elements.mlScreen.hidden = true;
  if (standalonePlayground) {
    elements.standalonePlaygroundCategory.textContent = standalonePlayground.category;
    elements.standalonePlaygroundTitle.textContent = standalonePlayground.title;
    elements.standalonePlaygroundDescription.textContent = standalonePlayground.description;
    elements.standalonePlaygroundFrame.title = `${standalonePlayground.title} simulator`;
    if (elements.standalonePlaygroundFrame.getAttribute("src") !== standalonePlayground.src) {
      elements.standalonePlaygroundFrame.src = standalonePlayground.src;
    }
  }
  elements.conceptDetail.hidden = true;
  elements.conceptBrowser.hidden = false;
  if (page === "data-explorer") {
    elements.learningScreen.dataset.mode = "data-explorer";
    elements.learningScreen.hidden = false;
    elements.learningTitle.textContent = "Machine Learning Playground";
    activateDatasetSource(activeSource);
  }
  if (page === "ml-playground") {
    elements.mlScreen.hidden = false;
    elements.mlScreen.dataset.mode = "train";
    setupMlEventListeners();
    initMlPlayground();
  }
  const categoryPlayground = categoryPlaygrounds[page];
  if (categoryPlayground) {
    showSimulatorPage(page, categoryPlayground);
  }
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function showSimulatorPage(page, categoryPlayground) {
  elements.simulatorScreen.hidden = false;
  const heading = document.querySelector("#simulator-screen .page-heading");
  let header = document.querySelector("#category-playground-header");
  if (!header) {
    header = document.createElement("div");
    header.id = "category-playground-header";
    header.className = "page-heading";
    header.innerHTML = [
      '<p class="eyebrow"></p>',
      "<h1></h1>",
      '<p class="page-lede"></p>',
    ].join("");
    heading?.after(header);
  }
  const isCategoryPage = page !== "simulator";
  header.hidden = !isCategoryPage;
  if (heading) {
    heading.hidden = isCategoryPage;
  }
  if (isCategoryPage) {
    header.querySelector(".eyebrow").textContent = categoryPlayground.category;
    header.querySelector("h1").textContent = categoryPlayground.title;
    header.querySelector(".page-lede").textContent = categoryPlayground.description;
  }
  const allowedPages = isCategoryPage ? new Set(categoryPlayground.pages) : null;
  document.querySelectorAll("#simulator-screen .learning-card").forEach((card) => {
    card.hidden = allowedPages ? !allowedPages.has(card.dataset.page) : false;
  });
  document.querySelectorAll("#simulator-screen .learning-number").forEach((number, index) => {
    number.textContent = String(index + 1).padStart(2, "0");
  });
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

document.querySelectorAll(".visualizer-tab").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".visualizer-tab").forEach((tab) => {
      const active = tab === button;
      tab.classList.toggle("active", active);
      tab.setAttribute("aria-selected", String(active));
    });
    elements.dataStructuresFrame.src = button.dataset.visualizerSrc;
    elements.dataStructuresFrame.title = button.dataset.visualizerTitle;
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

elements.backToMenu.addEventListener("click", () => showPage("home"));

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

async function initMlPlayground() {
  setupMlEventListeners();
  resetMlState();
  await Promise.all([loadMlAlgorithms(), loadMlSampleDatasets()]);
  setMlTask("classification", { autoLoad: true });
}

function resetMlState() {
  mlDataset = null;
  mlDatasetName = "";
  mlAlgorithm = null;
  mlModelId = null;
  mlResults = null;
  mlSelectedAlgorithm = null;
  mlDataPage = 0;
  elements.mlDatasetName.textContent = "";
  elements.mlDatasetDesc.textContent = "";
  elements.mlTargetSelect.innerHTML = "";
  elements.mlResultsWrap.hidden = true;
  elements.mlPredictWrap.hidden = true;
  elements.mlPredictResult.textContent = "";
  elements.mlTrainNotice.hidden = true;
  elements.mlTrainButton.disabled = true;
  elements.mlTrainButton.textContent = "Train model";
  elements.mlTestSize.value = "0.2";
  elements.mlClustersInput.value = "5";
  elements.mlAlgorithmDesc.textContent = "";
  elements.mlDatasetSource.value = "sample";
  renderMlDataPage();
}

function clearMlResults() {
  mlModelId = null;
  mlResults = null;
  mlSelectedTestIndex = -1;
  elements.mlResultsWrap.hidden = true;
  elements.mlPredictWrap.hidden = true;
  elements.mlPredictResult.textContent = "";
  if (elements.mlAlgoDetails) {
    elements.mlAlgoDetails.hidden = true;
    elements.mlAlgoDetails.innerHTML = "";
  }
}

function showMlNotice(message, kind = "success") {
  elements.mlTrainNotice.textContent = message;
  elements.mlTrainNotice.dataset.kind = kind;
  elements.mlTrainNotice.hidden = false;
}

function clearMlNotice() {
  elements.mlTrainNotice.hidden = true;
  elements.mlTrainNotice.textContent = "";
}

async function loadMlAlgorithms() {
  try {
    const response = await fetch("/api/ml/algorithms");
    if (!response.ok) throw new Error("Could not load algorithms.");
    const data = await response.json();
    mlAlgorithms = data.algorithms || {};
    renderMlModelOptions();
  } catch (error) {
    showMlNotice(error.message, "error");
  }
}

function renderMlModelOptions() {
  const previous = mlSelectedAlgorithm;
  elements.mlAlgorithmSelect.innerHTML = "";
  for (const key of ML_MODELS_BY_TASK[mlTask] || []) {
    const info = mlAlgorithms[key];
    const option = document.createElement("option");
    option.value = key;
    option.textContent = info ? info.title : key;
    elements.mlAlgorithmSelect.appendChild(option);
  }
  const keys = ML_MODELS_BY_TASK[mlTask] || [];
  const initial = keys.includes(previous) ? previous : keys[0];
  if (initial) selectMlAlgorithm(initial);
}

const ML_HYPERPARAMS = {
  "logistic-regression": [
    { key: "C", label: "Regularization C", type: "number", value: "1", min: "0.01", step: "0.1" },
    { key: "max_iter", label: "Max iterations", type: "number", value: "1000", min: "50", step: "50", parse: "int" },
  ],
  "softmax-regression": [
    { key: "C", label: "Regularization C", type: "number", value: "1", min: "0.01", step: "0.1" },
    { key: "max_iter", label: "Max iterations", type: "number", value: "1000", min: "50", step: "50", parse: "int" },
  ],
  "decision-tree": [
    { key: "max_depth", label: "Max depth (blank = unlimited)", type: "number", value: "", min: "1", step: "1", parse: "int", optional: true },
    { key: "min_samples_split", label: "Min samples to split", type: "number", value: "2", min: "2", step: "1", parse: "int" },
  ],
  "decision-tree-reg": [
    { key: "max_depth", label: "Max depth (blank = unlimited)", type: "number", value: "", min: "1", step: "1", parse: "int", optional: true },
    { key: "min_samples_split", label: "Min samples to split", type: "number", value: "2", min: "2", step: "1", parse: "int" },
  ],
  "random-forest": [
    { key: "n_estimators", label: "Trees (n_estimators)", type: "number", value: "100", min: "1", step: "10", parse: "int" },
    { key: "max_depth", label: "Max depth (blank = unlimited)", type: "number", value: "", min: "1", step: "1", parse: "int", optional: true },
  ],
  "random-forest-reg": [
    { key: "n_estimators", label: "Trees (n_estimators)", type: "number", value: "100", min: "1", step: "10", parse: "int" },
    { key: "max_depth", label: "Max depth (blank = unlimited)", type: "number", value: "", min: "1", step: "1", parse: "int", optional: true },
  ],
  "gradient-boosting": [
    { key: "n_estimators", label: "Stages (n_estimators)", type: "number", value: "100", min: "1", step: "10", parse: "int" },
    { key: "learning_rate", label: "Learning rate", type: "number", value: "0.1", min: "0.01", step: "0.01" },
    { key: "max_depth", label: "Max depth", type: "number", value: "3", min: "1", step: "1", parse: "int" },
  ],
  "gradient-boosting-reg": [
    { key: "n_estimators", label: "Stages (n_estimators)", type: "number", value: "100", min: "1", step: "10", parse: "int" },
    { key: "learning_rate", label: "Learning rate", type: "number", value: "0.1", min: "0.01", step: "0.01" },
    { key: "max_depth", label: "Max depth", type: "number", value: "3", min: "1", step: "1", parse: "int" },
  ],
  "knn": [
    { key: "n_neighbors", label: "Neighbors (k)", type: "number", value: "5", min: "1", step: "1", parse: "int" },
  ],
  "knn-reg": [
    { key: "n_neighbors", label: "Neighbors (k)", type: "number", value: "5", min: "1", step: "1", parse: "int" },
  ],
  "naive-bayes": [
    { key: "var_smoothing", label: "Variance smoothing", type: "text", value: "1e-9" },
  ],
  "svm": [
    { key: "C", label: "Regularization C", type: "number", value: "1", min: "0.01", step: "0.1" },
    { key: "kernel", label: "Kernel", type: "select", value: "rbf", options: ["rbf", "linear", "poly", "sigmoid"] },
    { key: "gamma", label: "Gamma (rbf/poly/sigmoid)", type: "text", value: "scale" },
  ],
  "svm-reg": [
    { key: "C", label: "Regularization C", type: "number", value: "1", min: "0.01", step: "0.1" },
    { key: "epsilon", label: "Epsilon (scaled target)", type: "number", value: "0.1", min: "0", step: "0.01" },
  ],
  "neural-network": [
    { key: "hidden_layer_sizes", label: "Hidden layers (comma-separated)", type: "text", value: "64, 32", parse: "hiddenLayers" },
    { key: "learning_rate_init", label: "Learning rate", type: "number", value: "0.001", min: "0.0001", step: "0.0005" },
    { key: "max_iter", label: "Max iterations", type: "number", value: "500", min: "50", step: "50", parse: "int" },
  ],
  "neural-network-reg": [
    { key: "hidden_layer_sizes", label: "Hidden layers (comma-separated)", type: "text", value: "64, 32", parse: "hiddenLayers" },
    { key: "learning_rate_init", label: "Learning rate", type: "number", value: "0.001", min: "0.0001", step: "0.0005" },
    { key: "max_iter", label: "Max iterations", type: "number", value: "500", min: "50", step: "50", parse: "int" },
  ],
};

function renderMlHyperparameters() {
  const wrap = elements.mlHyperparams;
  if (!wrap) return;
  wrap.innerHTML = "";
  const specs = ML_HYPERPARAMS[mlSelectedAlgorithm] || [];
  wrap.hidden = !specs.length;
  if (!specs.length) return;
  const title = document.createElement("p");
  title.className = "ml-hyperparams-title";
  title.textContent = "Hyperparameters";
  wrap.appendChild(title);
  for (const spec of specs) {
    const field = document.createElement("div");
    field.className = "ml-field";
    const label = document.createElement("label");
    label.htmlFor = `ml-hp-${spec.key}`;
    label.textContent = spec.label;
    field.appendChild(label);
    let input;
    if (spec.type === "select") {
      input = document.createElement("select");
      for (const optionValue of spec.options || []) {
        const option = document.createElement("option");
        option.value = optionValue;
        option.textContent = optionValue;
        if (optionValue === spec.value) option.selected = true;
        input.appendChild(option);
      }
    } else {
      input = document.createElement("input");
      input.type = spec.type;
      input.value = spec.value || "";
      if (spec.min) input.min = spec.min;
      if (spec.step) input.step = spec.step;
    }
    input.id = `ml-hp-${spec.key}`;
    field.appendChild(input);
    wrap.appendChild(field);
  }
}

function collectMlHyperparameters() {
  const params = {};
  for (const spec of ML_HYPERPARAMS[mlSelectedAlgorithm] || []) {
    const input = document.querySelector(`#ml-hp-${spec.key}`);
    if (!input) continue;
    const raw = String(input.value).trim();
    if (spec.optional && raw === "") continue;
    if (raw === "") continue;
    if (spec.type === "select") {
      params[spec.key] = raw;
    } else if (spec.parse === "hiddenLayers") {
      const layers = raw.split(",").map((part) => parseInt(part.trim(), 10)).filter((n) => Number.isFinite(n) && n > 0);
      if (layers.length) params[spec.key] = layers;
    } else if (spec.parse === "int") {
      const value = parseInt(raw, 10);
      if (Number.isFinite(value)) params[spec.key] = value;
    } else if (spec.type === "number" || spec.key === "var_smoothing") {
      const value = Number(raw);
      if (Number.isFinite(value)) params[spec.key] = value;
    } else {
      params[spec.key] = raw;
    }
  }
  return params;
}

function selectMlAlgorithm(key) {
  mlSelectedAlgorithm = key || null;
  if (key) elements.mlAlgorithmSelect.value = key;
  const info = mlAlgorithms[key] || {};
  elements.mlAlgorithmDesc.textContent = info.description || "";
  const isClustering = mlTask === "clustering";
  elements.mlUnsupervisedHint.hidden = !isClustering;
  elements.mlTargetField.hidden = isClustering;
  elements.mlTestSizeField.hidden = false;
  elements.mlClustersField.hidden = !isClustering || key === "dbscan";
  elements.mlDbscanFields.hidden = !(isClustering && key === "dbscan");
  elements.mlTargetSelect.disabled = isClustering;
  renderMlHyperparameters();
  if (!isClustering && mlDataset) {
    renderMlTargetOptions();
  } else if (isClustering) {
    elements.mlTargetSelect.innerHTML = '<option value="">(none — clustering)</option>';
  }
  updateMlTrainButton();
}

function setMlTask(task, { autoLoad = false } = {}) {
  if (!ML_MODELS_BY_TASK[task]) return;
  mlTask = task;
  document.querySelectorAll(".ml-task-tab").forEach((tab) => {
    const active = tab.dataset.mlTask === task;
    tab.classList.toggle("active", active);
    tab.setAttribute("aria-selected", String(active));
  });
  elements.mlTaskHint.textContent = ML_TASK_HINTS[task] || "";
  clearMlResults();
  clearMlNotice();
  if (autoLoad && elements.mlDatasetSource.value === "sample") {
    mlDataset = null;
    mlDatasetName = "";
    mlDataPage = 0;
    elements.mlDatasetName.textContent = "";
    elements.mlDatasetDesc.textContent = "";
  }
  renderMlDatasetOptions();
  renderMlModelOptions();
  if (autoLoad && elements.mlDatasetSource.value === "sample") {
    const first = mlCatalogForTask()[0];
    if (first) loadMlDatasetByName(first.name);
  }
  drawMlVisualization();
  updateMlTrainButton();
}

function mlCatalogForTask() {
  return mlCatalog.filter((entry) => entry.task === mlTask);
}

function renderMlDatasetOptions() {
  const previous = elements.mlSampleSelect.value;
  elements.mlSampleSelect.innerHTML = "";
  const entries = mlCatalogForTask();
  if (!entries.length) {
    const option = document.createElement("option");
    option.value = "";
    option.textContent = "No datasets for this task";
    elements.mlSampleSelect.appendChild(option);
    return;
  }
  for (const entry of entries) {
    const option = document.createElement("option");
    option.value = entry.name;
    option.textContent = entry.rows ? `${entry.title} · ${entry.rows} samples` : entry.title;
    elements.mlSampleSelect.appendChild(option);
  }
  if (entries.some((entry) => entry.name === previous)) {
    elements.mlSampleSelect.value = previous;
  }
}

function updateMlTrainButton() {
  const ready = Boolean(mlDataset && mlSelectedAlgorithm);
  elements.mlTrainButton.disabled = !ready;
}

async function loadMlSampleDatasets() {
  try {
    const response = await fetch("/api/ml/datasets");
    if (!response.ok) throw new Error("Could not load datasets.");
    const data = await response.json();
    const byName = new Map((data.datasets || []).map((entry) => [entry.name, entry]));
    const catalog = data.catalog && data.catalog.length ? data.catalog : null;
    if (catalog) {
      mlCatalog = catalog.map((entry) => ({ ...entry, ...(byName.get(entry.name) || {}) }));
    } else {
      mlCatalog = (data.datasets || []).map((entry) => ({
        name: entry.name, title: entry.title || entry.name, task: entry.task || "classification",
        targetColumn: entry.targetColumn || null, rows: entry.rows || null,
        description: entry.description || "",
      }));
    }
    renderMlDatasetOptions();
  } catch (error) {
    showMlNotice(error.message, "error");
  }
}

function switchMlDatasetSource(source) {
  elements.mlSampleSelectWrap.hidden = source !== "sample";
  elements.mlUploadWrap.hidden = source !== "upload";
  elements.mlCustomWrap.hidden = source !== "custom";
  clearMlNotice();
  clearMlResults();
  mlDataset = null;
  mlDatasetName = "";
  mlDataPage = 0;
  elements.mlDatasetName.textContent = "";
  elements.mlDatasetDesc.textContent = "";
  elements.mlTargetSelect.innerHTML = "";
  renderMlDataPage();
  drawMlVisualization();
  if (source === "sample") {
    const first = mlCatalogForTask()[0];
    if (first) loadMlDatasetByName(first.name);
  }
  updateMlTrainButton();
}

function parseCsvText(text) {
  const rows = [];
  let row = [];
  let field = "";
  let inQuotes = false;
  const src = String(text || "").replace(/\r\n/g, "\n").replace(/\r/g, "\n");
  for (let i = 0; i < src.length; i += 1) {
    const ch = src[i];
    if (inQuotes) {
      if (ch === '"') {
        if (src[i + 1] === '"') { field += '"'; i += 1; } else { inQuotes = false; }
      } else { field += ch; }
    } else if (ch === '"') { inQuotes = true; } else if (ch === ",") { row.push(field); field = ""; } else if (ch === "\n") { row.push(field); rows.push(row); row = []; field = ""; } else { field += ch; }
  }
  if (field.length || row.length) { row.push(field); rows.push(row); }
  const nonEmpty = rows.filter((r) => r.some((c) => String(c).trim() !== ""));
  if (!nonEmpty.length) return { columns: [], rows: [] };
  const columns = nonEmpty[0].map((c) => String(c).trim());
  const objects = nonEmpty.slice(1).map((values) => {
    const obj = {};
    columns.forEach((col, index) => { obj[col] = values[index] !== undefined ? String(values[index]).trim() : ""; });
    return obj;
  });
  return { columns, rows: objects };
}

async function loadMlDatasetByName(name) {
  if (!name) return;
  try {
    const response = await fetch(`/api/samples/${encodeURIComponent(name)}`);
    if (!response.ok) throw new Error("Could not load dataset.");
    const csv = await response.text();
    const { columns, rows } = parseCsvText(csv);
    const entry = mlCatalog.find((item) => item.name === name) || {};
    setMlDataset({
      columns, rows, csv, name,
      title: entry.title || name,
      description: entry.description || "",
      targetColumn: entry.targetColumn || null,
    });
  } catch (error) {
    showMlNotice(error.message, "error");
  }
}

function setMlDataset(next) {
  mlDataset = next;
  mlDatasetName = next.name || next.title || "Custom Data";
  mlDataPage = 0;
  clearMlResults();
  elements.mlDatasetName.textContent = `${next.title || next.name || "Dataset"} — ${next.rows.length} samples · ${next.columns.length} columns`;
  elements.mlDatasetDesc.textContent = next.description || "";
  if (mlTask === "clustering") {
    elements.mlTargetSelect.innerHTML = '<option value="">(none — clustering)</option>';
  } else {
    renderMlTargetOptions(next.targetColumn);
  }
  renderMlDataPage();
  drawMlVisualization();
  updateMlTrainButton();
}

function renderMlDataPage() {
  const head = elements.mlDataHead;
  const body = elements.mlDataBody;
  if (!head || !body) return;
  head.innerHTML = "";
  body.innerHTML = "";
  const rows = mlDataset ? mlDataset.rows : [];
  const columns = mlDataset ? mlDataset.columns : [];
  const totalPages = rows.length ? Math.ceil(rows.length / ML_PAGE_SIZE) : 0;
  if (mlDataPage > Math.max(0, totalPages - 1)) mlDataPage = Math.max(0, totalPages - 1);
  if (mlDataPage < 0) mlDataPage = 0;

  const targetColumn = mlTask === "clustering" ? "" : elements.mlTargetSelect.value;
  const headRow = document.createElement("tr");
  const indexTh = document.createElement("th");
  indexTh.scope = "col";
  indexTh.textContent = "#";
  headRow.appendChild(indexTh);
  for (const col of columns) {
    const th = document.createElement("th");
    th.scope = "col";
    if (col === targetColumn) th.className = "target-column";
    th.textContent = col;
    headRow.appendChild(th);
  }
  head.appendChild(headRow);

  if (!rows.length) {
    const tr = document.createElement("tr");
    const td = document.createElement("td");
    td.className = "ml-data-empty";
    td.colSpan = Math.max(1, columns.length + 1);
    td.textContent = "Select a dataset to preview its samples.";
    tr.appendChild(td);
    body.appendChild(tr);
  } else {
    const start = mlDataPage * ML_PAGE_SIZE;
    const pageRows = rows.slice(start, start + ML_PAGE_SIZE);
    pageRows.forEach((row, offset) => {
      const tr = document.createElement("tr");
      const idx = document.createElement("td");
      idx.className = "row-index";
      idx.textContent = String(start + offset + 1);
      tr.appendChild(idx);
      for (const col of columns) {
        const td = document.createElement("td");
        if (col === targetColumn) td.className = "target-column";
        const value = row[col];
        td.textContent = value === "" || value === undefined ? "—" : String(value);
        td.title = td.textContent;
        tr.appendChild(td);
      }
      body.appendChild(tr);
    });
  }

  const start = rows.length ? mlDataPage * ML_PAGE_SIZE + 1 : 0;
  const end = Math.min(rows.length, (mlDataPage + 1) * ML_PAGE_SIZE);
  elements.mlDataMeta.textContent = rows.length ? `${rows.length} samples · ${columns.length} columns` : "No dataset loaded";
  elements.mlDataCaption.textContent = rows.length ? `Showing rows ${start}–${end} of ${rows.length}` : "Showing 0 of 0 samples";
  elements.mlDataPageIndicator.textContent = totalPages ? `Page ${mlDataPage + 1} of ${totalPages}` : "Page 0 of 0";
  elements.mlDataPrev.disabled = mlDataPage <= 0;
  elements.mlDataNext.disabled = mlDataPage >= totalPages - 1;
}

async function createMlCustomDataset() {
  const columnsText = elements.mlCustomColumns.value.trim();
  const samplesText = elements.mlCustomSamples.value.trim();
  if (!columnsText || !samplesText) {
    showMlNotice("Enter feature names and sample rows.", "error");
    return;
  }
  const lines = samplesText.split("\n").map((l) => l.trim()).filter(Boolean);
  const { columns, rows } = parseCsvText([columnsText, ...lines].join("\n"));
  const csv = [columns.join(","), ...rows.map((r) => columns.map((c) => r[c] !== undefined ? String(r[c]) : "").join(","))].join("\n");
  setMlDataset({ columns, rows, csv, name: "", title: "Custom Data", description: "", targetColumn: null });
  showMlNotice(`Custom dataset created: ${rows.length} rows.`, "success");
}

function renderMlTargetOptions(preferredTarget) {
  const previous = elements.mlTargetSelect.value;
  elements.mlTargetSelect.innerHTML = "";
  if (!mlDataset) return;
  const columns = mlDataset.columns;
  for (const col of columns) {
    const option = document.createElement("option");
    option.value = col;
    option.textContent = col;
    elements.mlTargetSelect.appendChild(option);
  }
  const wanted = [preferredTarget, previous, columns[columns.length - 1]].find((candidate) => candidate && columns.includes(candidate));
  if (wanted) elements.mlTargetSelect.value = wanted;
  renderMlDataPage();
}

async function trainMlModel() {
  if (!mlDataset || !mlSelectedAlgorithm) return;
  clearMlNotice();
  elements.mlTrainButton.disabled = true;
  elements.mlTrainButton.textContent = "Training…";
  showMlNotice("Training model…", "loading");

  const isClustering = mlTask === "clustering";
  const targetColumn = isClustering ? "" : elements.mlTargetSelect.value;
  const testSize = parseFloat(elements.mlTestSize.value) || 0.2;

  const isBuiltIn = elements.mlDatasetSource.value === "sample" && mlDataset.name;
  let hyperparameters = {};
  if (isClustering) {
    hyperparameters = mlSelectedAlgorithm === "dbscan"
      ? { eps: parseFloat(elements.mlEpsInput.value) || 0.7, min_samples: parseInt(elements.mlMinSamplesInput.value, 10) || 5 }
      : { n_clusters: parseInt(elements.mlClustersInput.value, 10) || 5 };
  } else {
    hyperparameters = collectMlHyperparameters();
  }
  const payload = {
    command: "train",
    algorithm: mlSelectedAlgorithm,
    dataset: isBuiltIn ? mlDataset.name : undefined,
    csvData: isBuiltIn ? undefined : mlDataset.csv,
    targetColumn: targetColumn || undefined,
    testSize,
    hyperparameters,
  };

  try {
    const response = await fetch("/api/ml/train", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(payload),
    });
    const result = await response.json();
    if (!result.success) {
      showMlNotice(result.error || "Training failed.", "error");
      elements.mlTrainButton.disabled = false;
      elements.mlTrainButton.textContent = "Train model";
      return;
    }
    mlModelId = result.modelId;
    mlResults = result;
    renderMlResults(result);
    showMlNotice("Training complete.", "success");
    elements.mlTrainButton.disabled = false;
    elements.mlTrainButton.textContent = "Train model";
    elements.mlResultsWrap.hidden = false;
    elements.mlPredictWrap.hidden = false;
    setupMlPredictForm();
    setMlDefaultSelection(result);
    drawMlVisualization();
    renderMlAlgoDetails();
  } catch (error) {
    showMlNotice(error.message, "error");
    elements.mlTrainButton.disabled = false;
    elements.mlTrainButton.textContent = "Train model";
  }
}

function renderMlResults(result) {
  elements.mlMetricsGrid.innerHTML = "";
  const metrics = result.metrics || {};
  const metricEntries = [];
  if (result.taskType === "regression") {
    if (metrics.mse != null) metricEntries.push({ label: "MSE", value: metrics.mse.toExponential(4), small: true });
    if (metrics.rmse != null) metricEntries.push({ label: "RMSE", value: metrics.rmse.toFixed(2) });
    if (metrics.mae != null) metricEntries.push({ label: "MAE", value: metrics.mae.toFixed(2) });
    if (metrics.r2 != null) metricEntries.push({ label: "R²", value: metrics.r2.toFixed(4) });
  } else if (result.taskType === "classification") {
    if (metrics.accuracy != null) metricEntries.push({ label: "Accuracy", value: (metrics.accuracy * 100).toFixed(1) + "%" });
    if (metrics.precision != null) metricEntries.push({ label: "Precision", value: metrics.precision.toFixed(3) });
    if (metrics.recall != null) metricEntries.push({ label: "Recall", value: metrics.recall.toFixed(3) });
    if (metrics.f1 != null) metricEntries.push({ label: "F1 Score", value: metrics.f1.toFixed(3) });
  } else if (result.taskType === "clustering") {
    if (metrics.clusters != null) metricEntries.push({ label: "Clusters", value: metrics.clusters });
    if (metrics.inertia != null) metricEntries.push({ label: "Inertia", value: metrics.inertia.toFixed(2) });
    if (metrics.silhouette != null) metricEntries.push({ label: "Silhouette", value: metrics.silhouette.toFixed(4) });
    if (metrics.bic != null) metricEntries.push({ label: "BIC", value: Math.round(metrics.bic).toLocaleString(), small: true });
    if (metrics.noiseRatio != null) metricEntries.push({ label: "Noise", value: `${(metrics.noiseRatio * 100).toFixed(1)}%` });
  }
  for (const entry of metricEntries) {
    const card = document.createElement("div");
    card.className = "ml-metric-card";
    card.innerHTML = `<span class="ml-metric-label">${entry.label}</span><span class="ml-metric-value${entry.small ? ' small' : ''}">${entry.value}</span>`;
    elements.mlMetricsGrid.appendChild(card);
  }

  elements.mlFeatureImportanceWrap.hidden = true;
  elements.mlPredictionsWrap.hidden = true;
  if (result.featureImportance && result.featureImportance.length) {
    elements.mlFeatureImportanceWrap.hidden = false;
    elements.mlFeatureImportance.innerHTML = "";
    const sorted = [...result.featureImportance].sort((a, b) => Math.abs(b.importance) - Math.abs(a.importance));
    const maxImportance = Math.abs(sorted[0].importance) || 1;
    for (const item of sorted.slice(0, 10)) {
      const el = document.createElement("div");
      el.className = "ml-feature-item";
      const pct = Math.round((Math.abs(item.importance) / maxImportance) * 100);
      const name = document.createElement("span");
      name.className = "ml-feature-name";
      name.textContent = item.feature;
      el.appendChild(name);
      const bar = document.createElement("div");
      bar.className = "ml-feature-bar";
      const fill = document.createElement("div");
      fill.className = "ml-feature-bar-fill";
      fill.style.width = `${pct}%`;
      bar.appendChild(fill);
      el.appendChild(bar);
      const value = document.createElement("span");
      value.className = "ml-feature-value";
      value.textContent = Number(item.importance).toFixed(3);
      el.appendChild(value);
      elements.mlFeatureImportance.appendChild(el);
    }
  }
  if (result.predictions && result.predictions.length) {
    elements.mlPredictionsWrap.hidden = false;
    elements.mlPredictions.innerHTML = "";
    const actuals = result.actuals || [];
    const count = Math.min(result.predictions.length, 8);
    for (let i = 0; i < count; i++) {
      const row = document.createElement("div");
      const hasActual = actuals[i] !== undefined;
      const correct = !hasActual || String(actuals[i]) === String(result.predictions[i]);
      row.className = correct ? "ml-prediction-row" : "ml-prediction-row wrong";
      const left = document.createElement("span");
      left.textContent = hasActual ? `#${i + 1} · actual ${actuals[i]} → predicted ${result.predictions[i]}` : `Pred ${i + 1}: ${result.predictions[i]}`;
      row.appendChild(left);
      const mark = document.createElement("span");
      mark.className = correct ? "ml-pred-mark ok" : "ml-pred-mark bad";
      mark.textContent = hasActual ? (correct ? "✓ correct" : "✕ wrong") : "";
      row.appendChild(mark);
      elements.mlPredictions.appendChild(row);
    }
  }
}

function setupMlPredictForm() {
  elements.mlPredictForm.innerHTML = "";
  elements.mlPredictResult.innerHTML = "";
  if (!mlResults || !mlResults.featureNames) return;
  const sampleRow = mlDataset && mlDataset.rows.length ? mlDataset.rows[0] : null;
  for (const feature of mlResults.featureNames) {
    const field = document.createElement("div");
    field.className = "ml-predict-field";
    const label = document.createElement("label");
    label.textContent = feature;
    field.appendChild(label);
    const input = document.createElement("input");
    input.type = "text";
    input.dataset.feature = feature;
    input.placeholder = feature;
    if (sampleRow && sampleRow[feature] !== undefined) input.value = String(sampleRow[feature]);
    input.addEventListener("input", () => input.classList.remove("invalid"));
    field.appendChild(input);
    elements.mlPredictForm.appendChild(field);
  }
}

async function predictMl() {
  if (!mlModelId) return;
  const features = {};
  const inputs = elements.mlPredictForm.querySelectorAll("input");
  const missing = [];
  for (const input of inputs) {
    const raw = input.value.trim();
    if (raw === "") {
      missing.push(input.dataset.feature);
      input.classList.add("invalid");
      continue;
    }
    input.classList.remove("invalid");
    const numeric = Number(raw);
    features[input.dataset.feature] = Number.isFinite(numeric) ? numeric : raw;
  }
  if (missing.length) {
    elements.mlPredictResult.textContent = `Fill in: ${missing.join(", ")}`;
    elements.mlPredictResult.style.color = "#a63c3c";
    return;
  }
  try {
    const response = await fetch("/api/ml/predict", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ command: "predict", modelId: mlModelId, features }),
    });
    const result = await response.json();
    if (result.error) {
      elements.mlPredictResult.textContent = result.error || "Prediction failed.";
      elements.mlPredictResult.style.color = "#a63c3c";
      return;
    }
    elements.mlPredictResult.innerHTML = "";
    const decodedRaw = result.decodedPredictions ? result.decodedPredictions[0] : result.predictions[0];
    const decoded = typeof decodedRaw === "number" ? Number(decodedRaw).toFixed(2) : decodedRaw;
    const heading = document.createElement("div");
    heading.textContent = `Prediction: ${decoded}`;
    elements.mlPredictResult.appendChild(heading);
    if (Array.isArray(result.probabilities) && result.probabilities.length && Array.isArray(result.classes)) {
      const classes = mlResults && mlResults.visualization && mlResults.visualization.classes ? mlResults.visualization.classes : result.classes;
      const probas = document.createElement("div");
      probas.className = "ml-predict-probas";
      probas.textContent = result.classes.map((cls, i) => {
        const label = classes && classes[i] !== undefined ? classes[i] : cls;
        return `${label}: ${((Number(result.probabilities[0][i]) || 0) * 100).toFixed(1)}%`;
      }).join(" · ");
      elements.mlPredictResult.appendChild(probas);
    }
    elements.mlPredictResult.style.color = "#237b60";
  } catch (error) {
    elements.mlPredictResult.textContent = error.message;
    elements.mlPredictResult.style.color = "#a63c3c";
  }
}

const ML_VIZ_COLORS = ["#2563eb", "#dc2626", "#16a34a", "#9333ea", "#ea580c", "#0891b2", "#db2777", "#65a30d"];

function formatVizValue(value) {
  if (!Number.isFinite(value)) return "—";
  const abs = Math.abs(value);
  if (abs >= 10000) return Math.round(value).toLocaleString();
  if (abs >= 1000) return Math.round(value).toLocaleString();
  if (abs >= 100) return value.toFixed(0);
  if (abs >= 10) return value.toFixed(1);
  return String(parseFloat(value.toFixed(2)));
}

function mlNumericColumns(excludeColumn) {
  if (!mlDataset) return [];
  return mlDataset.columns.filter((col) => {
    if (col === excludeColumn) return false;
    let numeric = 0;
    for (const row of mlDataset.rows) {
      const raw = row[col];
      if (raw !== undefined && String(raw).trim() !== "" && Number.isFinite(Number(raw))) numeric += 1;
    }
    return mlDataset.rows.length > 0 && numeric / mlDataset.rows.length >= 0.8;
  });
}

function setMlVizLegend(items) {
  const legend = elements.mlVizLegend;
  if (!legend) return;
  legend.replaceChildren();
  for (const item of items) {
    const wrap = document.createElement("span");
    wrap.className = "lg-item";
    if (item.x) {
      const mark = document.createElement("span");
      mark.className = "lg-x";
      mark.textContent = "✕";
      wrap.appendChild(mark);
    } else {
      const dot = document.createElement("span");
      dot.className = "lg-dot";
      dot.style.background = item.color || "#2563eb";
      wrap.appendChild(dot);
    }
    wrap.appendChild(document.createTextNode(item.label));
    legend.appendChild(wrap);
  }
}

let mlSelectedTestIndex = -1;
let mlVizTestScreen = [];

function escHtml(value) {
  return String(value === undefined || value === null ? "" : value).replace(/[&<>"']/g, (ch) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch]));
}

function barRowsHtml(title, items) {
  if (!items || !items.length) return "";
  const rows = items.map((item) => {
    const max = item.max !== undefined && item.max !== null ? item.max : Math.max(...items.map((entry) => Math.abs(entry.value || 0)), 0) || 1;
    const pct = Math.max(0, Math.min(100, (Math.abs(item.value || 0) / max) * 100));
    const display = item.display !== undefined ? item.display : formatVizValue(Number(item.value));
    return `<div class="ml-bar-row"><span class="ml-bar-label" title="${escHtml(item.label)}">${escHtml(item.label)}</span><div class="ml-bar-track"><div class="ml-bar-fill" style="width:${pct.toFixed(1)}%;background:${item.color || "#4a68e4"}"></div></div><span class="ml-bar-value">${escHtml(display)}</span></div>`;
  }).join("");
  return `<h5>${escHtml(title)}</h5>${rows}`;
}

function signedBarsHtml(title, items) {
  if (!items || !items.length) return "";
  const maxAbs = Math.max(...items.map((entry) => Math.abs(entry.value || 0)), 0) || 1;
  const rows = items.map((item) => {
    const pct = Math.max(0, Math.min(100, (Math.abs(item.value || 0) / maxAbs) * 100));
    const color = item.value >= 0 ? "#2563eb" : "#dc2626";
    const display = item.display !== undefined ? item.display : Number(item.value).toFixed(3);
    return `<div class="ml-bar-row"><span class="ml-bar-label" title="${escHtml(item.label)}">${escHtml(item.label)}</span><div class="ml-bar-track"><div class="ml-bar-fill" style="width:${pct.toFixed(1)}%;background:${color}"></div></div><span class="ml-bar-value">${escHtml(display)}</span></div>`;
  }).join("");
  return `<h5>${escHtml(title)}</h5>${rows}`;
}

function stagedBarsHtml(title, values, invert) {
  if (!values || !values.length) return "";
  const notify = Math.min(...values);
  const notifyMax = Math.max(...values);
  const span = notifyMax - notify;
  const bars = values.map((value, i) => {
    let pct = 100;
    if (span > 0) pct = invert ? 12 + (88 * (notifyMax - value)) / span : 12 + (88 * (value - notify)) / span;
    return `<div class="ml-staged-bar${invert ? "" : ""}" style="height:${pct.toFixed(1)}%" title="Stage ${i + 1}: ${formatVizValue(Number(value))}"></div>`;
  }).join("");
  return `<h5>${escHtml(title)}</h5><div class="ml-staged-bars">${bars}</div>`;
}

function sparklineHtml(title, values) {
  if (!values || values.length < 2) return "";
  const width = 520; const height = 76; const pad = 8;
  const min = Math.min(...values); const max = Math.max(...values);
  const span = max - min || 1;
  const points = values.map((value, i) => {
    const x = pad + (i * (width - pad * 2)) / (values.length - 1);
    const y = height - pad - ((Number(value) - min) / span) * (height - pad * 2);
    return `${x.toFixed(1)},${y.toFixed(1)}`;
  }).join(" ");
  return `<h5>${escHtml(title)}</h5><svg width="100%" height="${height}" viewBox="0 0 ${width} ${height}" preserveAspectRatio="none" style="border:1px solid #edf0f5;border-radius:8px;background:#fbfcff"><polyline points="${points}" fill="none" stroke="#7c3aed" stroke-width="2"/></svg>`;
}

function activationBarsHtml(title, layers) {
  if (!layers || !layers.length) return "";
  let html = `<h5>${escHtml(title)}</h5>`;
  layers.forEach((units, layerIndex) => {
    if (!units || !units.length) return;
    const max = Math.max(...units.map((v) => Math.abs(v)), 0) || 1;
    const bars = units.map((value) => `<div class="ml-activation-bar" style="height:${Math.max(3, (Math.abs(value) / max) * 100).toFixed(1)}%" title="${formatVizValue(Number(value))}"></div>`).join("");
    html += `<p class="ml-detail-hint" style="margin-top:8px">Hidden layer ${layerIndex + 1} · ${units.length} units (bar height ∝ activation)</p><div class="ml-activation-bars">${bars}</div>`;
  });
  return html;
}

function neighborTableHtml(neighbor, isRegression) {
  if (!neighbor || !neighbor.indices || !neighbor.indices.length) return "";
  const rows = neighbor.indices.map((trainIndex, i) => {
    const label = neighbor.labels && neighbor.labels[i] !== undefined ? neighbor.labels[i] : "—";
    return `<tr><td>${i + 1}</td><td>${formatVizValue(Number(neighbor.distances[i]))}</td><td>${escHtml(isRegression ? formatVizValue(Number(label)) : label)}</td></tr>`;
  }).join("");
  return `<h5>Nearest training neighbours (standardized distance)</h5><table class="ml-detail-table"><thead><tr><th>#</th><th>Distance</th><th>${isRegression ? "Target value" : "Neighbour class"}</th></tr></thead><tbody>${rows}</tbody></table>`;
}

function treeSvgHtml(tree, highlight) {
  if (!tree || !tree.nodes || !tree.nodes.length) return "";
  const byId = new Map(tree.nodes.map((node) => [node.id, node]));
  const positions = new Map();
  let leafCounter = 0;
  function layout(id, depth) {
    const node = byId.get(id);
    if (!node) return { x: 0, depth };
    if (!node.left || node.left < 0) {
      const x = leafCounter * 104 + 56;
      leafCounter += 1;
      positions.set(id, { x, y: depth * 58 + 30, depth });
      return { x, depth };
    }
    const left = layout(node.left, depth + 1);
    const right = layout(node.right, depth + 1);
    const x = (left.x + right.x) / 2;
    positions.set(id, { x, y: depth * 58 + 30, depth });
    return { x, depth: Math.max(left.depth, right.depth) };
  }
  const rootInfo = layout(tree.nodes[0].id, 0);
  const width = Math.max(340, leafCounter * 104 + 24);
  const height = (rootInfo.depth + 1) * 58 + 36;
  let edges = "";
  let boxes = "";
  for (const node of tree.nodes) {
    const pos = positions.get(node.id);
    if (!pos) continue;
    const active = highlight && highlight.has(node.id);
    if (node.left && node.left >= 0 && positions.has(node.left)) {
      const child = positions.get(node.left);
      edges += `<line x1="${pos.x}" y1="${pos.y + 15}" x2="${child.x}" y2="${child.y - 15}" stroke="${active ? "#dc2626" : "#94a3b8"}" stroke-width="${active ? 2.4 : 1.3}"/>`;
    }
    if (node.right && node.right >= 0 && positions.has(node.right)) {
      const child = positions.get(node.right);
      edges += `<line x1="${pos.x}" y1="${pos.y + 15}" x2="${child.x}" y2="${child.y - 15}" stroke="${active ? "#dc2626" : "#94a3b8"}" stroke-width="${active ? 2.4 : 1.3}"/>`;
    }
  }
  for (const node of tree.nodes) {
    const pos = positions.get(node.id);
    if (!pos) continue;
    const active = highlight && highlight.has(node.id);
    const isLeaf = !node.left || node.left < 0;
    let label = "";
    if (isLeaf) {
      label = node.classLabel !== null && node.classLabel !== undefined
        ? `${node.classLabel} ${Math.round((node.classProbability || 0) * 100)}%`
        : `${formatVizValue(Number(node.value))}`;
    } else {
      const feature = String(node.feature || "").length > 15 ? `${String(node.feature).slice(0, 14)}…` : String(node.feature || "");
      label = `${feature} ≤ ${formatVizValue(Number(node.threshold))}`;
    }
    boxes += `<g><rect x="${pos.x - 47}" y="${pos.y - 15}" width="94" height="30" rx="7" fill="${active ? "#fff1f2" : "#ffffff"}" stroke="${active ? "#dc2626" : "#cbd5e1"}" stroke-width="${active ? 2.2 : 1.2}"/><text x="${pos.x}" y="${pos.y + 4}" text-anchor="middle" font-size="9.5" fill="#1e293b">${escHtml(label)}</text></g>`;
  }
  return `<div class="ml-tree-wrap"><svg width="${width}" height="${height}">${edges}${boxes}</svg></div>`;
}

function dendrogramSvgHtml(merges) {
  if (!merges || !merges.length) return "";
  const nLeaves = merges.length + 1;
  const width = Math.max(340, nLeaves * 7 + 24);
  const height = 230;
  const bottom = height - 18;
  const top = 14;
  const maxDist = Math.max(...merges.map((m) => Number(m[2]) || 0), 0) || 1;
  const yFor = (dist) => bottom - (Number(dist) / maxDist) * (bottom - top);
  const pos = new Map();
  for (let i = 0; i < nLeaves; i += 1) pos.set(i, { x: 12 + i * 7 + 3, y: bottom });
  let lines = "";
  merges.forEach((merge, k) => {
    const a = Number(merge[0]); const b = Number(merge[1]); const dist = Number(merge[2]) || 0;
    const pa = pos.get(a); const pb = pos.get(b);
    if (!pa || !pb) return;
    const y = yFor(dist);
    lines += `<line x1="${pa.x}" y1="${pa.y}" x2="${pa.x}" y2="${y}" stroke="#64748b" stroke-width="1.2"/>`;
    lines += `<line x1="${pb.x}" y1="${pb.y}" x2="${pb.x}" y2="${y}" stroke="#64748b" stroke-width="1.2"/>`;
    lines += `<line x1="${pa.x}" y1="${y}" x2="${pb.x}" y2="${y}" stroke="#64748b" stroke-width="1.2"/>`;
    pos.set(nLeaves + k, { x: (pa.x + pb.x) / 2, y });
  });
  return `<div class="ml-dendro-wrap"><svg width="${width}" height="${height}">${lines}</svg></div>`;
}

function setMlDefaultSelection(result) {
  mlSelectedTestIndex = -1;
  const viz = result && result.visualization;
  if (!viz || !Array.isArray(viz.testPoints) || !viz.testPoints.length) return;
  if (viz.type === "classification") {
    const wrongIndex = viz.testPoints.findIndex((point) => !point.correct);
    mlSelectedTestIndex = wrongIndex >= 0 ? wrongIndex : 0;
  } else {
    mlSelectedTestIndex = 0;
  }
}

function onMlVizCanvasClick(event) {
  if (!mlVizTestScreen.length || !elements.mlVizCanvas) return;
  const rect = elements.mlVizCanvas.getBoundingClientRect();
  const x = event.clientX - rect.left;
  const y = event.clientY - rect.top;
  let best = null;
  let bestDist = 20;
  for (const point of mlVizTestScreen) {
    const dist = Math.hypot(point.x - x, point.y - y);
    if (dist < bestDist) { bestDist = dist; best = point; }
  }
  if (best) {
    mlSelectedTestIndex = best.index;
    drawMlVisualization();
    renderMlAlgoDetails();
  }
}

function renderMlAlgoDetails() {
  const el = elements.mlAlgoDetails;
  if (!el) return;
  const viz = mlResults && mlResults.visualization;
  if (!viz) {
    el.hidden = true;
    el.innerHTML = "";
    return;
  }
  const details = viz.details || {};
  const algorithm = viz.algorithm || mlSelectedAlgorithm || "";
  const algorithmTitle = (mlAlgorithms[algorithm] && mlAlgorithms[algorithm].title) || algorithm;
  const sel = mlSelectedTestIndex >= 0 ? mlSelectedTestIndex : 0;
  const sections = [`<h4>How ${escHtml(algorithmTitle)} decides — fitted-model evidence</h4>`];

  if (viz.type === "classification" && Array.isArray(viz.testPoints) && viz.testPoints.length) {
    const tp = viz.testPoints[sel] || viz.testPoints[0];
    const confidence = tp.probabilities ? Math.max(...tp.probabilities.map((v) => Number(v) || 0)) : null;
    sections.push(`<p class="ml-detail-line">Selected test sample <b>#${sel + 1}</b>: actual <b>${escHtml(tp.actual)}</b> → predicted <b>${escHtml(tp.predicted)}</b> — <b>${tp.correct ? "correct" : "incorrect"}</b>${confidence !== null ? ` · confidence <b>${(confidence * 100).toFixed(1)}%</b>` : ""}</p><p class="ml-detail-hint">Click any ringed test point in the plot to inspect that sample.</p>`);
    if (tp.probabilities && viz.classes) {
      sections.push(barRowsHtml("Class probabilities — predict_proba()", viz.classes.map((label, i) => ({ label, value: Number(tp.probabilities[i]) || 0, max: 1, display: `${((Number(tp.probabilities[i]) || 0) * 100).toFixed(1)}%`, color: ML_VIZ_COLORS[i % ML_VIZ_COLORS.length] }))));
    }
    if (algorithm === "logistic-regression" || algorithm === "softmax-regression") {
      const coefData = details.coefficients;
      if (coefData && coefData.rows && coefData.rows.length) {
        const row = coefData.rows.find((entry) => String(entry.label) === String(tp.predicted)) || coefData.rows[0];
        sections.push(signedBarsHtml(`Logistic weights for predicted class "${row.label}" (standardized features)`, coefData.features.map((feature, i) => ({ label: feature, value: Number(row.weights[i]) || 0 }))));
        sections.push(`<p class="ml-detail-line">Intercept for this class: <b>${formatVizValue(Number(row.intercept))}</b>. Larger positive weights push the sigmoid/softmax score toward this class.</p>`);
      }
    } else if (algorithm === "knn") {
      const neighbor = details.neighbors && details.neighbors[sel];
      if (neighbor) {
        sections.push(neighborTableHtml(neighbor, false));
        const tally = {};
        for (const label of neighbor.labels || []) tally[label] = (tally[label] || 0) + 1;
        const tallyText = Object.entries(tally).map(([label, count]) => `${label} ×${count}`).join(" · ");
        sections.push(`<p class="ml-detail-line">Majority vote among the ${details.nNeighbors || neighbor.labels.length} nearest training neighbours: <b>${escHtml(tallyText)}</b> → predicted <b>${escHtml(tp.predicted)}</b>.</p>`);
      }
    } else if (algorithm === "decision-tree") {
      const path = new Set(details.paths && details.paths[sel] ? details.paths[sel] : []);
      sections.push(`<p class="ml-detail-line">Decision path for the selected sample follows <b>${path.size} nodes</b> down to leaf <b>${escHtml(details.leaves && details.leaves[sel] !== undefined ? details.leaves[sel] : "—")}</b> (highlighted in red). Each box shows the fitted split condition.</p>`);
      sections.push(treeSvgHtml(details.tree, path));
    } else if (algorithm === "random-forest") {
      const votes = details.votesByTest && details.votesByTest[sel];
      if (votes && viz.classes) {
        sections.push(barRowsHtml(`Individual tree votes (${details.nTrees || votes.reduce((a, b) => a + b, 0)} trees)`, viz.classes.map((label, i) => ({ label, value: Number(votes[i]) || 0, max: details.nTrees || Math.max(...votes), display: `${votes[i]} trees`, color: ML_VIZ_COLORS[i % ML_VIZ_COLORS.length] }))));
      }
      if (details.treeAccuracies && details.treeAccuracies.length) {
        const accs = details.treeAccuracies.map((v) => Number(v));
        const mean = accs.reduce((a, b) => a + b, 0) / accs.length;
        sections.push(`<p class="ml-detail-line">Per-tree test accuracy: mean <b>${(mean * 100).toFixed(1)}%</b>, weakest tree ${(Math.min(...accs) * 100).toFixed(1)}%, strongest ${(Math.max(...accs) * 100).toFixed(1)}%. The forest prediction is the majority vote above.</p>`);
      }
    } else if (algorithm === "gradient-boosting") {
      if (details.stagedAccuracy && details.stagedAccuracy.length) {
        sections.push(stagedBarsHtml("Test accuracy after each boosting stage (staged_predict)", details.stagedAccuracy.map((v) => Number(v)), false));
        sections.push(`<p class="ml-detail-line">Final stage accuracy <b>${(Number(details.stagedAccuracy[details.stagedAccuracy.length - 1]) * 100).toFixed(1)}%</b> after ${details.nStages || details.stagedAccuracy.length} sequential trees. Each new tree corrects the ensemble's remaining errors.</p>`);
      }
    } else if (algorithm === "naive-bayes") {
      if (details.priors && viz.classes) {
        sections.push(barRowsHtml("Class priors P(class)", viz.classes.map((label, i) => ({ label, value: Number(details.priors[i]) || 0, max: 1, display: `${((Number(details.priors[i]) || 0) * 100).toFixed(1)}%`, color: ML_VIZ_COLORS[i % ML_VIZ_COLORS.length] }))));
      }
      if (details.means && details.vars && details.features) {
        const shown = details.features.slice(0, 4);
        const header = `<tr><th>Class</th>${shown.map((f) => `<th>${escHtml(f)} · mean ± sd</th>`).join("")}</tr>`;
        const body = viz.classes.map((label, ci) => `<tr><td><b>${escHtml(label)}</b></td>${shown.map((unused, fi) => {
          const featureIndex = details.features.indexOf(unused);
          const sd = Math.sqrt(Math.max(0, Number(details.vars[ci][featureIndex]) || 0));
          return `<td>${formatVizValue(Number(details.means[ci][featureIndex]))} ± ${formatVizValue(sd)}</td>`;
        }).join("")}</tr>`).join("");
        sections.push(`<h5>Feature likelihoods — Gaussian mean ± sd per class (first ${shown.length} features)</h5><table class="ml-detail-table"><thead>${header}</thead><tbody>${body}</tbody></table><p class="ml-detail-hint">Naive Bayes multiplies prior × per-feature Gaussian likelihoods to get the posteriors above.</p>`);
      }
    } else if (algorithm === "svm") {
      if (details.supportCounts && viz.classes) {
        sections.push(viz.classes.map((label, i) => `<span class="ml-detail-chip">${escHtml(label)}: ${details.supportCounts[i] || 0} support vectors</span>`).join(""));
      }
      if (Array.isArray(tp.scores) && tp.scores.length) {
        if (tp.scores.length === 1) {
          sections.push(`<p class="ml-detail-line">Signed decision score <b>${Number(tp.scores[0]).toFixed(3)}</b>: the sign selects the predicted side of the hyperplane and |score| is the signed distance to the margin (scores near 0 are the least confident).</p>`);
        } else if (viz.classes && tp.scores.length === viz.classes.length) {
          sections.push(signedBarsHtml("Decision scores per class (decision_function)", viz.classes.map((label, i) => ({ label, value: Number(tp.scores[i]) || 0 }))));
        } else {
          sections.push(`<p class="ml-detail-line">Pairwise decision scores: <b>${tp.scores.map((v) => Number(v).toFixed(2)).join(", ")}</b>.</p>`);
        }
      }
      sections.push(`<p class="ml-detail-hint">Ringed points in the plot are the ${details.nSupport || 0} support vectors — the training samples closest to the decision boundary that define the margins.</p>`);
    } else if (algorithm === "neural-network") {
      if (details.layerSizes) {
        sections.push(`<p class="ml-detail-line">Network layers: <b>${details.layerSizes.join(" → ")}</b>.</p>`);
      }
      sections.push(activationBarsHtml("Hidden-layer activations for the selected sample (forward pass)", details.hiddenActivationsByTest && details.hiddenActivationsByTest[sel]));
      sections.push(`<p class="ml-detail-hint">The output layer turns the last hidden activations into the class probabilities shown above.</p>`);
    }
  } else if (viz.type === "regression" && Array.isArray(viz.testPoints) && viz.testPoints.length) {
    const tp = viz.testPoints[sel] || viz.testPoints[0];
    sections.push(`<p class="ml-detail-line">Selected test sample <b>#${sel + 1}</b>: actual <b>${escHtml(formatVizValue(Number(tp.actual)))}</b>, predicted <b>${escHtml(formatVizValue(Number(tp.predicted)))}</b>, residual <b>${escHtml(formatVizValue(Number(tp.residual)))}</b>.</p><p class="ml-detail-hint">Click any test point in the plot to inspect that sample.</p>`);
    if (algorithm === "linear-regression") {
      const coefData = details.coefficients;
      if (coefData) {
        sections.push(signedBarsHtml("Regression coefficients (standardized features)", coefData.features.map((feature, i) => ({ label: feature, value: Number(coefData.weights[i]) || 0 }))));
        sections.push(`<p class="ml-detail-line">Intercept: <b>${formatVizValue(Number(coefData.intercept))}</b>. Prediction = intercept + Σ weight × standardized feature.</p>`);
      }
    } else if (algorithm === "decision-tree-reg") {
      const path = new Set(details.paths && details.paths[sel] ? details.paths[sel] : []);
      sections.push(`<p class="ml-detail-line">The selected sample reaches leaf <b>${escHtml(details.leaves && details.leaves[sel] !== undefined ? details.leaves[sel] : "—")}</b> through ${path.size} fitted splits (red path); the leaf value is its prediction.</p>`);
      sections.push(treeSvgHtml(details.tree, path));
    } else if (algorithm === "random-forest-reg") {
      const preds = details.treePredictionsByTest && details.treePredictionsByTest[sel];
      if (preds && preds.length) {
        const mean = preds.reduce((a, b) => a + Number(b), 0) / preds.length;
        const variance = preds.reduce((a, b) => a + (Number(b) - mean) ** 2, 0) / preds.length;
        sections.push(`<span class="ml-detail-chip">${details.nTrees || preds.length} trees</span><span class="ml-detail-chip">min ${escHtml(formatVizValue(Math.min(...preds.map(Number))))}</span><span class="ml-detail-chip">mean ${escHtml(formatVizValue(mean))}</span><span class="ml-detail-chip">max ${escHtml(formatVizValue(Math.max(...preds.map(Number))))}</span><span class="ml-detail-chip">sd ${escHtml(formatVizValue(Math.sqrt(variance)))}</span>`);
        sections.push(`<p class="ml-detail-line">The forest prediction is the <b>average of all individual tree predictions</b> (vertical whiskers in the plot). Actual value: <b>${escHtml(formatVizValue(Number(tp.actual)))}</b>.</p>`);
      }
    } else if (algorithm === "gradient-boosting-reg") {
      if (details.stagedRmse && details.stagedRmse.length) {
        sections.push(stagedBarsHtml("Test RMSE after each boosting stage (lower is better)", details.stagedRmse.map((v) => Number(v)), true));
      }
      sections.push(sparklineHtml("Accumulated prediction for the selected sample, stage by stage", details.stagedPredictionsByTest && details.stagedPredictionsByTest[sel]));
      sections.push(`<p class="ml-detail-line">Each stage adds one shallow tree's correction to the running prediction; the curve converges toward the actual value.</p>`);
    } else if (algorithm === "knn-reg") {
      const neighbor = details.neighbors && details.neighbors[sel];
      if (neighbor) {
        sections.push(neighborTableHtml(neighbor, true));
        const values = (neighbor.labels || []).map(Number);
        const mean = values.length ? values.reduce((a, b) => a + b, 0) / values.length : 0;
        sections.push(`<p class="ml-detail-line">Prediction = mean of the ${values.length} neighbour targets = <b>${escHtml(formatVizValue(mean))}</b> (model predicted <b>${escHtml(formatVizValue(Number(tp.predicted)))}</b>).</p>`);
      }
    } else if (algorithm === "svm-reg") {
      sections.push(`<span class="ml-detail-chip">ε = ${escHtml(formatVizValue(Number(details.epsilon)))}</span><span class="ml-detail-chip">${details.nSupport || 0} support vectors</span>`);
      sections.push(`<p class="ml-detail-line">Support Vector Regression tolerates errors inside the ε-insensitive tube (shaded band around the perfect-prediction diagonal). The selected sample's residual is <b>${escHtml(formatVizValue(Number(tp.residual)))}</b> — ${Math.abs(Number(tp.residual)) <= Number(details.epsilon || 0) ? "inside the tube." : "outside the tube."}</p>`);
    } else if (algorithm === "neural-network-reg") {
      if (details.layerSizes) sections.push(`<p class="ml-detail-line">Network layers: <b>${details.layerSizes.join(" → ")}</b> (single output unit = predicted value).</p>`);
      sections.push(activationBarsHtml("Hidden-layer activations for the selected sample (forward pass)", details.hiddenActivationsByTest && details.hiddenActivationsByTest[sel]));
    }
  } else if (viz.type === "clustering" && Array.isArray(viz.testPoints) && viz.testPoints.length) {
    const tp = viz.testPoints[sel] || viz.testPoints[0];
    const clusterLabel = Number(tp.cluster) === -1 ? "Noise (−1)" : `Cluster ${tp.cluster}`;
    sections.push(`<p class="ml-detail-line">Selected test sample (dataset row <b>#${Number(tp.index) + 1}</b>) is assigned to <b>${escHtml(clusterLabel)}</b> by the fitted model.</p><p class="ml-detail-hint">Click any ringed test point in the plot to inspect its assignment.</p>`);
    if (tp.probabilities) {
      sections.push(barRowsHtml("Cluster membership probabilities (predict_proba)", tp.probabilities.map((value, i) => ({ label: `Cluster ${i}`, value: Number(value) || 0, max: 1, display: `${((Number(value) || 0) * 100).toFixed(1)}%`, color: ML_VIZ_COLORS[i % ML_VIZ_COLORS.length] }))));
    }
    if (tp.distances && viz.centroids && viz.centroids.length) {
      sections.push(barRowsHtml("Distance to each centroid (standardized space)", tp.distances.map((value, i) => ({ label: `Cluster ${viz.centroids[i] ? viz.centroids[i].cluster : i}`, value: Number(value) || 0, display: formatVizValue(Number(value)), color: ML_VIZ_COLORS[i % ML_VIZ_COLORS.length] }))));
      const nearest = tp.distances.indexOf(Math.min(...tp.distances.map(Number)));
      sections.push(`<p class="ml-detail-line">Nearest centroid is <b>Cluster ${viz.centroids[nearest] ? viz.centroids[nearest].cluster : nearest}</b> — that is the assigned cluster.</p>`);
    }
    if (tp.nearestCoreDistance !== null && tp.nearestCoreDistance !== undefined) {
      sections.push(`<p class="ml-detail-line">Nearest DBSCAN core sample is <b>${Number(tp.nearestCoreDistance).toFixed(3)}</b> away (standardized space); the test sample inherits that core point's cluster.</p>`);
    }
    if (algorithm === "dbscan") {
      const counts = details.roleCounts || {};
      sections.push(`<span class="ml-detail-chip">Core: ${counts.core || 0}</span><span class="ml-detail-chip">Border: ${counts.border || 0}</span><span class="ml-detail-chip">Noise: ${counts.noise || 0}</span><span class="ml-detail-chip">eps: ${escHtml(formatVizValue(Number(details.eps)))}</span><span class="ml-detail-chip">min_samples: ${escHtml(details.minSamples)}</span>`);
      sections.push(`<p class="ml-detail-hint">Core points have at least min_samples neighbours within eps; border points are reachable from a core point. Ringed points are unseen test samples assigned via their nearest core sample.</p>`);
    } else if (algorithm === "agglomerative") {
      sections.push(`<p class="ml-detail-line">Hierarchical merges on the training split (linkage: ${escHtml(details.linkage || "ward")}):</p>`);
      sections.push(dendrogramSvgHtml(details.dendrogram));
      sections.push(`<p class="ml-detail-hint">Cutting this dendrogram at ${details.nClusters || "—"} clusters gives the fitted groups. Test samples join the cluster whose centroid is nearest.</p>`);
    } else if (algorithm === "gaussian-mixture" && details.weights) {
      sections.push(barRowsHtml("Mixture weights (prior per component)", details.weights.map((value, i) => ({ label: `Cluster ${i}`, value: Number(value) || 0, max: 1, display: `${((Number(value) || 0) * 100).toFixed(1)}%`, color: ML_VIZ_COLORS[i % ML_VIZ_COLORS.length] }))));
    } else if (algorithm === "kmeans") {
      const m = mlResults.metrics || {};
      sections.push(`<p class="ml-detail-line">K-Means assigns each test sample to its <b>nearest centroid</b> (✕ in the plot). Training inertia: <b>${m.inertia !== undefined ? formatVizValue(Number(m.inertia)) : "—"}</b>, silhouette: <b>${m.silhouette !== undefined && m.silhouette !== null ? Number(m.silhouette).toFixed(3) : "—"}</b>.</p>`);
    }
  }

  if (viz && Array.isArray(viz.testPoints) && viz.testPoints.length > 1) {
    const total = viz.testPoints.length;
    const prevDisabled = sel <= 0 ? " disabled" : "";
    const nextDisabled = sel >= total - 1 ? " disabled" : "";
    sections.push(`<p class="ml-detail-line"><button type="button" class="ml-detail-nav" data-ml-nav="-1"${prevDisabled}>‹ Prev sample</button><button type="button" class="ml-detail-nav" data-ml-nav="1"${nextDisabled}>Next sample ›</button> <span class="ml-detail-hint">sample ${sel + 1} of ${total} — or click a ringed point in the plot</span></p>`);
  }

  el.innerHTML = sections.join("");
  el.hidden = false;
}

function drawMlVisualization() {
  const canvas = elements.mlVizCanvas;
  if (!canvas) return;
  const rect = canvas.getBoundingClientRect();
  const width = Math.round(rect.width);
  const height = Math.round(rect.height) || 420;
  if (width < 80) return;
  const dpr = window.devicePixelRatio || 1;
  canvas.width = width * dpr;
  canvas.height = height * dpr;
  const ctx = canvas.getContext("2d");
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, width, height);
  ctx.fillStyle = "#fbfcff";
  ctx.fillRect(0, 0, width, height);
  mlVizTestScreen = [];

  const titleEl = elements.mlVizTitle;
  const captionEl = elements.mlVizCaption;

  if (!mlDataset || !mlDataset.rows.length) {
    titleEl.textContent = "Dataset visualization";
    captionEl.textContent = "Load a dataset to see it plotted here.";
    setMlVizLegend([]);
    ctx.fillStyle = "#97a1b1";
    ctx.font = "12px system-ui, sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("No dataset loaded", width / 2, height / 2);
    return;
  }

  const margin = { left: 68, right: 18, top: 16, bottom: 48 };
  const plotW = width - margin.left - margin.right;
  const plotH = height - margin.top - margin.bottom;

  function paddedRange(values) {
    const finite = values.filter((v) => Number.isFinite(v));
    if (!finite.length) return [0, 1];
    let min = Math.min(...finite);
    let max = Math.max(...finite);
    if (min === max) { min -= 0.5; max += 0.5; }
    const pad = (max - min) * 0.08;
    return [min - pad, max + pad];
  }

  function drawAxes(xRange, yRange, xLabel, yLabel) {
    const sx = (v) => margin.left + ((v - xRange[0]) / (xRange[1] - xRange[0])) * plotW;
    const sy = (v) => margin.top + plotH - ((v - yRange[0]) / (yRange[1] - yRange[0])) * plotH;
    ctx.strokeStyle = "#e6ebf2";
    ctx.fillStyle = "#738098";
    ctx.font = "10px system-ui, sans-serif";
    ctx.lineWidth = 1;
    for (let i = 0; i <= 4; i += 1) {
      const xv = xRange[0] + ((xRange[1] - xRange[0]) * i) / 4;
      const yv = yRange[0] + ((yRange[1] - yRange[0]) * i) / 4;
      ctx.beginPath(); ctx.moveTo(sx(xv), margin.top); ctx.lineTo(sx(xv), margin.top + plotH); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(margin.left, sy(yv)); ctx.lineTo(margin.left + plotW, sy(yv)); ctx.stroke();
      ctx.textAlign = "center";
      ctx.fillText(formatVizValue(xv), sx(xv), margin.top + plotH + 16);
      ctx.textAlign = "right";
      ctx.fillText(formatVizValue(yv), margin.left - 8, sy(yv) + 3);
    }
    return { sx, sy };
  }

  function finishAxes(xLabel, yLabel) {
    ctx.strokeStyle = "#cbd5e1";
    ctx.strokeRect(margin.left, margin.top, plotW, plotH);
    ctx.fillStyle = "#4d5a70";
    ctx.font = "600 11px system-ui, sans-serif";
    ctx.textAlign = "center";
    ctx.fillText(xLabel, margin.left + plotW / 2, height - 8);
    ctx.save();
    ctx.translate(14, margin.top + plotH / 2);
    ctx.rotate(-Math.PI / 2);
    ctx.fillText(yLabel, 0, 0);
    ctx.restore();
  }

  function dot(sx, sy, px, py, color, radius, alpha) {
    ctx.save();
    ctx.globalAlpha = alpha === undefined ? 0.8 : alpha;
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(sx(px), sy(py), radius, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  function cross(sx, sy, px, py, size, color, lineWidth) {
    const x = sx(px); const y = sy(py);
    ctx.save();
    ctx.strokeStyle = color;
    ctx.lineWidth = lineWidth || 2;
    ctx.beginPath();
    ctx.moveTo(x - size, y - size); ctx.lineTo(x + size, y + size);
    ctx.moveTo(x + size, y - size); ctx.lineTo(x - size, y + size);
    ctx.stroke();
    ctx.restore();
  }

  function ring(sx, sy, px, py, radius, color, lineWidth) {
    ctx.save();
    ctx.strokeStyle = color;
    ctx.lineWidth = lineWidth || 1.5;
    ctx.beginPath();
    ctx.arc(sx(px), sy(py), radius, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
  }

  const viz = mlResults && mlResults.visualization ? mlResults.visualization : null;
  const algorithmTitle = (mlAlgorithms[viz && viz.algorithm] && mlAlgorithms[viz.algorithm].title) || (viz && viz.algorithm) || "";

  // --- Classification: decision regions from the fitted model ---
  if (viz && viz.type === "classification" && viz.grid && viz.testPoints && viz.testPoints.length) {
    const grid = viz.grid;
    const xRange = [Number(grid.xMin), Number(grid.xMax)];
    const yRange = [Number(grid.yMin), Number(grid.yMax)];
    const xLabel = viz.projection ? viz.projection.xLabel : viz.xFeature;
    const yLabel = viz.projection ? viz.projection.yLabel : viz.yFeature;
    const { sx, sy } = drawAxes(xRange, yRange, xLabel, yLabel);
    const cellW = (xRange[1] - xRange[0]) / grid.nx;
    const cellH = (yRange[1] - yRange[0]) / grid.ny;
    ctx.save();
    for (let row = 0; row < grid.ny; row += 1) {
      for (let col = 0; col < grid.nx; col += 1) {
        const winner = grid.winners[row * grid.nx + col];
        if (winner === undefined || winner < 0) continue;
        let alpha = 0.2;
        if (grid.confidence && grid.confidence[row * grid.nx + col] !== null && grid.confidence[row * grid.nx + col] !== undefined) {
          alpha = 0.1 + 0.5 * Number(grid.confidence[row * grid.nx + col]);
        } else if (grid.scoresBinary && grid.scoresBinary[row * grid.nx + col] !== null && grid.scoresBinary[row * grid.nx + col] !== undefined) {
          alpha = 0.14 + 0.45 * Math.min(1, Math.abs(Number(grid.scoresBinary[row * grid.nx + col])) / 2);
        }
        ctx.globalAlpha = alpha;
        ctx.fillStyle = ML_VIZ_COLORS[winner % ML_VIZ_COLORS.length];
        const cellX = xRange[0] + col * cellW;
        const cellY = yRange[0] + row * cellH;
        ctx.fillRect(sx(cellX), sy(cellY + cellH), cellW * ((xRange[1] - xRange[0]) / plotW) + 1, cellH * ((yRange[1] - yRange[0]) / plotH) + 1);
      }
    }
    ctx.restore();

    const trainPoints = viz.trainPoints || [];
    for (const point of trainPoints) {
      dot(sx, sy, Number(point.x), Number(point.y), ML_VIZ_COLORS[(point.classIndex || 0) % ML_VIZ_COLORS.length], 2.6, 0.45);
    }

    if (viz.algorithm === "knn" && mlSelectedTestIndex >= 0 && viz.details && viz.details.neighbors && viz.details.neighbors[mlSelectedTestIndex]) {
      const selected = viz.testPoints[mlSelectedTestIndex];
      const neighbor = viz.details.neighbors[mlSelectedTestIndex];
      ctx.save();
      ctx.strokeStyle = "#ea580c";
      ctx.lineWidth = 1.4;
      ctx.setLineDash([4, 3]);
      for (const trainIndex of neighbor.indices || []) {
        const trainPoint = trainPoints[trainIndex];
        if (!trainPoint) continue;
        ctx.beginPath();
        ctx.moveTo(sx(Number(selected.x)), sy(Number(selected.y)));
        ctx.lineTo(sx(Number(trainPoint.x)), sy(Number(trainPoint.y)));
        ctx.stroke();
        ring(sx, sy, Number(trainPoint.x), Number(trainPoint.y), 6, "#ea580c", 1.8);
      }
      ctx.restore();
    }

    if (viz.algorithm === "svm" && viz.details && viz.details.supportVectors) {
      for (const svPoint of viz.details.supportVectors) {
        dot(sx, sy, Number(svPoint.x), Number(svPoint.y), ML_VIZ_COLORS[(svPoint.classIndex || 0) % ML_VIZ_COLORS.length], 5, 0.35);
        ring(sx, sy, Number(svPoint.x), Number(svPoint.y), 6.5, "#111827", 1.6);
      }
    }

    viz.testPoints.forEach((point, index) => {
      const px = Number(point.x); const py = Number(point.y);
      if (!Number.isFinite(px) || !Number.isFinite(py)) return;
      const selected = index === mlSelectedTestIndex;
      dot(sx, sy, px, py, ML_VIZ_COLORS[(point.actualIdx || 0) % ML_VIZ_COLORS.length], 4.2, 0.95);
      ring(sx, sy, px, py, selected ? 10 : 7, selected ? "#dc2626" : "#111827", selected ? 2.2 : 1.4);
      if (!point.correct) cross(sx, sy, px, py, 5, "#dc2626", 2);
      mlVizTestScreen.push({ x: sx(px), y: sy(py), index });
    });

    finishAxes(xLabel, yLabel);
    const wrong = viz.testPoints.filter((point) => !point.correct).length;
    titleEl.textContent = `Classification decision regions — ${algorithmTitle}`;
    const projectionText = viz.projection && viz.projection.method === "pca"
      ? `Axes are principal components fitted on the training split (visualization only — predictions use the original features, mapped back through the inverse PCA for the grid)`
      : `Axes are the original standardized features`;
    captionEl.textContent = `Background shading is the fitted ${algorithmTitle} model's predicted class at every location; deeper shading = higher confidence where probabilities exist. Small dots are training samples coloured by true class; ringed points are test samples (red ✕ = misclassified, ${wrong} of ${viz.testPoints.length}). ${projectionText}. Click a test point to see how the model decided.`;
    const legendItems = (viz.classes || []).map((label, i) => ({ color: ML_VIZ_COLORS[i % ML_VIZ_COLORS.length], label }));
    if (viz.algorithm === "svm") legendItems.push({ color: "#111827", label: "Support vector" });
    if (viz.algorithm === "knn") legendItems.push({ color: "#ea580c", label: "Nearest neighbour of selected sample" });
    legendItems.push({ x: true, label: "Misclassified test sample" });
    setMlVizLegend(legendItems);
    return;
  }

  // --- Regression: parity plot with algorithm overlays ---
  if (viz && viz.type === "regression" && viz.testPoints && viz.testPoints.length) {
    const targetColumn = viz.targetColumn || mlResults.targetColumn || "target";
    const actuals = viz.testPoints.map((p) => Number(p.actual));
    const predictedVals = viz.testPoints.map((p) => Number(p.predicted));
    const both = paddedRange(actuals.concat(predictedVals));
    const { sx, sy } = drawAxes(both, both, `Actual ${targetColumn}`, `Predicted ${targetColumn}`);
    const details = viz.details || {};
    if (viz.algorithm === "svm-reg" && details.epsilon !== undefined && details.epsilon !== null) {
      const eps = Number(details.epsilon) || 0;
      const lo = both[0]; const hi = both[1];
      ctx.save();
      ctx.globalAlpha = 0.14;
      ctx.fillStyle = "#9333ea";
      ctx.beginPath();
      ctx.moveTo(sx(lo), sy(lo + eps));
      ctx.lineTo(sx(hi - eps), sy(hi));
      ctx.lineTo(sx(hi), sy(hi - eps));
      ctx.lineTo(sx(lo + eps), sy(lo));
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }
    ctx.save();
    ctx.strokeStyle = "#94a3b8"; ctx.setLineDash([5, 4]); ctx.lineWidth = 1.2;
    ctx.beginPath(); ctx.moveTo(sx(both[0]), sy(both[0])); ctx.lineTo(sx(both[1]), sy(both[1])); ctx.stroke();
    ctx.restore();

    if (viz.algorithm === "random-forest-reg" && details.treePredictionsByTest) {
      viz.testPoints.forEach((point, index) => {
        const preds = details.treePredictionsByTest[index] || [];
        if (!preds.length) return;
        const values = preds.map(Number);
        const px = Number(point.actual);
        ctx.save();
        ctx.strokeStyle = index === mlSelectedTestIndex ? "#2563eb" : "#93c5fd";
        ctx.lineWidth = index === mlSelectedTestIndex ? 2.4 : 1.6;
        ctx.globalAlpha = 0.75;
        ctx.beginPath(); ctx.moveTo(sx(px), sy(Math.min(...values))); ctx.lineTo(sx(px), sy(Math.max(...values))); ctx.stroke();
        ctx.restore();
      });
    }

    viz.testPoints.forEach((point, index) => {
      const px = Number(point.actual); const py = Number(point.predicted);
      if (!Number.isFinite(px) || !Number.isFinite(py)) return;
      const selected = index === mlSelectedTestIndex;
      ctx.save();
      ctx.strokeStyle = selected ? "#dc2626" : "#94a3b8";
      ctx.lineWidth = selected ? 1.8 : 1;
      ctx.globalAlpha = selected ? 0.95 : 0.25;
      ctx.setLineDash([3, 3]);
      ctx.beginPath(); ctx.moveTo(sx(px), sy(px)); ctx.lineTo(sx(px), sy(py)); ctx.stroke();
      ctx.restore();
      dot(sx, sy, px, py, "#2563eb", selected ? 5 : 4.2, 0.9);
      if (selected) ring(sx, sy, px, py, 9, "#dc2626", 2);
      mlVizTestScreen.push({ x: sx(px), y: sy(py), index });
    });

    finishAxes(`Actual ${targetColumn}`, `Predicted ${targetColumn}`);
    const m = mlResults.metrics || {};
    titleEl.textContent = `Regression predictions — ${algorithmTitle}`;
    let overlayText = "";
    if (viz.algorithm === "svm-reg") overlayText = ` The shaded band is the ε-insensitive tube (±${formatVizValue(Number((viz.details || {}).epsilon))}).`;
    if (viz.algorithm === "random-forest-reg") overlayText = ` Vertical whiskers show the range of individual tree predictions behind each averaged forecast.`;
    if (viz.algorithm === "linear-regression") overlayText = ` Points near the dashed perfect-prediction line have small residuals; coefficients are listed below.`;
    captionEl.textContent = `Each point is a test sample: horizontal = actual ${targetColumn}, vertical = ${algorithmTitle} prediction. Dashed grey segments connect each prediction to the perfect-prediction line (residuals).${overlayText}${m.rmse !== undefined ? ` RMSE ${formatVizValue(Number(m.rmse))}, R² ${m.r2 !== undefined ? Number(m.r2).toFixed(3) : "—"}.` : ""} Click a point to inspect its prediction.`;
    const legendItems = [{ color: "#2563eb", label: "Test sample (predicted)" }];
    if (viz.algorithm === "svm-reg") legendItems.push({ color: "#9333ea", label: "ε-insensitive tube" });
    if (viz.algorithm === "random-forest-reg") legendItems.push({ color: "#93c5fd", label: "Individual tree predictions" });
    setMlVizLegend(legendItems);
    return;
  }

  // --- Clustering: projected train/test assignment ---
  if (viz && viz.type === "clustering" && viz.trainPoints && viz.testPoints) {
    const xLabel = viz.projection ? viz.projection.xLabel : viz.xFeature;
    const yLabel = viz.projection ? viz.projection.yLabel : viz.yFeature;
    const allX = viz.trainPoints.map((p) => Number(p.x)).concat(viz.testPoints.map((p) => Number(p.x)));
    const allY = viz.trainPoints.map((p) => Number(p.y)).concat(viz.testPoints.map((p) => Number(p.y)));
    const xRange = paddedRange(allX);
    const yRange = paddedRange(allY);
    const { sx, sy } = drawAxes(xRange, yRange, xLabel, yLabel);
    const isDbscan = viz.algorithm === "dbscan";
    for (const point of viz.trainPoints) {
      const px = Number(point.x); const py = Number(point.y);
      if (!Number.isFinite(px) || !Number.isFinite(py)) continue;
      if (isDbscan && point.role === "noise") {
        cross(sx, sy, px, py, 3.5, "#475569", 1.6);
      } else {
        const alpha = isDbscan && point.role === "border" ? 0.4 : 0.55;
        dot(sx, sy, px, py, ML_VIZ_COLORS[Math.max(0, Number(point.cluster)) % ML_VIZ_COLORS.length], 3.4, alpha);
      }
    }
    if (!isDbscan && viz.centroids) {
      for (const centroid of viz.centroids) cross(sx, sy, Number(centroid.x), Number(centroid.y), 8, "#111827", 2.5);
    }
    viz.testPoints.forEach((point, index) => {
      const px = Number(point.x); const py = Number(point.y);
      if (!Number.isFinite(px) || !Number.isFinite(py)) return;
      const selected = index === mlSelectedTestIndex;
      const isNoise = Number(point.cluster) === -1;
      dot(sx, sy, px, py, isNoise ? "#475569" : ML_VIZ_COLORS[Math.max(0, Number(point.cluster)) % ML_VIZ_COLORS.length], 5, 0.95);
      ring(sx, sy, px, py, selected ? 10 : 8, selected ? "#dc2626" : "#111827", selected ? 2.2 : 1.5);
      mlVizTestScreen.push({ x: sx(px), y: sy(py), index });
    });
    finishAxes(xLabel, yLabel);
    titleEl.textContent = `Clustering assignment — ${algorithmTitle}`;
    const projectionText = viz.projection && viz.projection.method === "pca"
      ? "Axes are principal components fitted on the training split (visualization only); assignments use the original standardized features."
      : "Axes are the original standardized features.";
    captionEl.textContent = isDbscan
      ? `Small points are training samples (core/border coloured by cluster, ✕ = noise). Ringed points are unseen test samples assigned by their nearest core sample. ${projectionText}`
      : `Small points are training samples coloured by cluster; ✕ marks centroids. Ringed points are unseen test samples assigned by the fitted ${algorithmTitle} model. ${projectionText} Click a test point for its assignment evidence below.`;
    const clusterIds = [...new Set(viz.trainPoints.concat(viz.testPoints).map((p) => Number(p.cluster)))].sort((a, b) => a - b);
    const legendItems = clusterIds.map((cluster) => cluster === -1
      ? { color: "#475569", label: "Noise" }
      : { color: ML_VIZ_COLORS[Math.max(0, cluster) % ML_VIZ_COLORS.length], label: `Cluster ${cluster}` });
    if (!isDbscan) legendItems.push({ x: true, label: "Centroid" });
    if (isDbscan) legendItems.push({ x: true, label: "Noise (train)" });
    setMlVizLegend(legendItems);
    return;
  }

  // --- Dataset view (before training) ---
  const selectedTarget = mlTask === "clustering" ? "" : (elements.mlTargetSelect.value || "");
  let xFeature = "";
  let yFeature = "";
  let points = [];
  let legend = [];
  let caption = "";
  if (mlTask === "regression" && selectedTarget) {
    const numeric = mlNumericColumns(selectedTarget);
    xFeature = numeric[0] || "";
    yFeature = selectedTarget;
    points = mlDataset.rows.map((row) => ({ x: Number(row[xFeature]), y: Number(row[yFeature]), color: "#2563eb" }));
    legend = [{ color: "#2563eb", label: "Sample" }];
    caption = `${xFeature} vs ${yFeature} for every sample in "${mlDatasetName}". Train a model to see its predictions on the test split.`;
  } else if (mlTask === "clustering") {
    const numeric = mlNumericColumns("");
    xFeature = numeric[0] || "";
    yFeature = numeric[1] || xFeature;
    points = mlDataset.rows.map((row) => ({ x: Number(row[xFeature]), y: Number(row[yFeature]), color: "#64748b" }));
    legend = [{ color: "#64748b", label: "Customer sample" }];
    caption = `${xFeature} vs ${yFeature} for every sample in "${mlDatasetName}". Train a clustering model to colour training samples and assign test samples.`;
  } else {
    const targetColumn = selectedTarget || mlDataset.columns[mlDataset.columns.length - 1];
    const numeric = mlNumericColumns(targetColumn);
    xFeature = numeric[0] || mlDataset.columns[0];
    yFeature = numeric[1] || xFeature;
    const classes = [];
    for (const row of mlDataset.rows) {
      const label = String(row[targetColumn]);
      if (!classes.includes(label)) classes.push(label);
    }
    const colorFor = (label) => ML_VIZ_COLORS[Math.max(0, classes.indexOf(String(label))) % ML_VIZ_COLORS.length];
    points = mlDataset.rows.map((row) => ({ x: Number(row[xFeature]), y: Number(row[yFeature]), color: colorFor(row[targetColumn]) }));
    legend = classes.map((label, i) => ({ color: ML_VIZ_COLORS[i % ML_VIZ_COLORS.length], label }));
    caption = `${xFeature} vs ${yFeature} for every sample in "${mlDatasetName}", coloured by ${targetColumn}. Train a model to overlay its decision regions and test predictions.`;
  }

  if (!xFeature || !yFeature) {
    titleEl.textContent = "Dataset visualization";
    captionEl.textContent = `Dataset "${mlDatasetName}" has no pair of numeric columns to plot.`;
    setMlVizLegend([]);
    ctx.fillStyle = "#97a1b1"; ctx.font = "12px system-ui, sans-serif"; ctx.textAlign = "center";
    ctx.fillText("No numeric feature pair to plot", width / 2, height / 2);
    return;
  }

  const xRange2 = paddedRange(points.map((p) => p.x));
  const yRange2 = paddedRange(points.map((p) => p.y));
  const scales = drawAxes(xRange2, yRange2, xFeature, yFeature);
  for (const point of points) {
    if (Number.isFinite(point.x) && Number.isFinite(point.y)) dot(scales.sx, scales.sy, point.x, point.y, point.color, 4, 0.7);
  }
  finishAxes(xFeature, yFeature);
  titleEl.textContent = "Dataset visualization";
  captionEl.textContent = caption;
  setMlVizLegend(legend);
}

function setupMlEventListeners() {
  if (mlListenersSetup) return;
  mlListenersSetup = true;
  elements.mlBackToMenu.addEventListener("click", () => showPage("home"));
  document.querySelectorAll(".ml-task-tab").forEach((tab) => {
    tab.addEventListener("click", () => setMlTask(tab.dataset.mlTask, { autoLoad: true }));
  });
  elements.mlDatasetSource.addEventListener("change", (event) => {
    switchMlDatasetSource(event.target.value);
  });
  elements.mlSampleSelect.addEventListener("change", (event) => {
    loadMlDatasetByName(event.target.value);
  });
  elements.mlFileInput.addEventListener("change", async (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    try {
      const csv = await file.text();
      const { columns, rows } = parseCsvText(csv);
      setMlDataset({ columns, rows, csv, name: "", title: file.name, description: "", targetColumn: null });
    } catch (error) {
      showMlNotice(error.message, "error");
    }
  });
  elements.mlAlgorithmSelect.addEventListener("change", (event) => {
    selectMlAlgorithm(event.target.value);
    clearMlResults();
    drawMlVisualization();
  });
  elements.mlTargetSelect.addEventListener("change", () => { renderMlDataPage(); drawMlVisualization(); });
  elements.mlVizCanvas.addEventListener("click", onMlVizCanvasClick);
  if (elements.mlAlgoDetails) {
    elements.mlAlgoDetails.addEventListener("click", (event) => {
      const button = event.target.closest("[data-ml-nav]");
      if (!button || button.disabled) return;
      const viz = mlResults && mlResults.visualization;
      if (!viz || !Array.isArray(viz.testPoints) || !viz.testPoints.length) return;
      const delta = Number(button.dataset.mlNav) || 0;
      const next = Math.min(viz.testPoints.length - 1, Math.max(0, (mlSelectedTestIndex >= 0 ? mlSelectedTestIndex : 0) + delta));
      if (next === mlSelectedTestIndex) return;
      mlSelectedTestIndex = next;
      drawMlVisualization();
      renderMlAlgoDetails();
    });
  }
  let mlResizeTimer = null;
  window.addEventListener("resize", () => {
    if (elements.mlScreen.hidden) return;
    clearTimeout(mlResizeTimer);
    mlResizeTimer = setTimeout(drawMlVisualization, 120);
  });
  elements.mlDataPrev.addEventListener("click", () => {
    if (mlDataPage > 0) { mlDataPage -= 1; renderMlDataPage(); }
  });
  elements.mlDataNext.addEventListener("click", () => {
    const totalPages = mlDataset ? Math.ceil(mlDataset.rows.length / ML_PAGE_SIZE) : 0;
    if (mlDataPage < totalPages - 1) { mlDataPage += 1; renderMlDataPage(); }
  });
  elements.mlCustomCreate.addEventListener("click", createMlCustomDataset);
  elements.mlTrainButton.addEventListener("click", trainMlModel);
  elements.mlPredictButton.addEventListener("click", predictMl);
}
