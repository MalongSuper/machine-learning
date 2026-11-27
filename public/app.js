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
  conceptSearch: document.querySelector("#concept-search"),
  conceptStatus: document.querySelector("#concept-status"),
  conceptList: document.querySelector("#concept-list"),
};

let dataset = null;
let currentPage = 0;
let selectedTarget = "";
let concepts = [];
let expandedConcept = "";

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

  if (concept[0] === "Mean, Median, and Mode") {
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
    if (title === "ROC-AUC Curve") {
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
      svg.append(svgElement("rect",{x:70,y:28,width:420,height:128,rx:8,fill:"#fff",opacity:.7,stroke:colors.line}));
      const neighbors=[[140,72],[185,121],[235,67],[402,113],[445,62]];
      svg.append(svgElement("circle",{cx:290,cy:92,r:72,fill:"none",stroke:"#d15f7c","stroke-width":1.5,"stroke-dasharray":"5 4"}));
      neighbors.forEach(([x,y],i)=>{svg.append(svgElement("line",{x1:290,y1:92,x2:x,y2:y,stroke:i<3?"#5877df":"#d15f7c","stroke-width":1.5,"stroke-dasharray":"3 3"}),svgElement("circle",{cx:x,cy:y,r:6,fill:i<3?"#5877df":"#d15f7c",stroke:"#fff","stroke-width":2}))});
      svg.append(svgElement("circle",{cx:290,cy:92,r:9,fill:"#17243b",stroke:"#fff","stroke-width":3}),svgElement("text",{x:290,y:174,fill:colors.ink,"text-anchor":"middle","font-size":9,"font-family":"sans-serif","font-weight":800},"TEST POINT + dashed radius + k nearest neighbors"));
    } else if (title === "Support Vector Machines (SVM)") {
      svg.append(svgElement("rect",{x:70,y:28,width:420,height:128,rx:8,fill:"#fff",opacity:.7,stroke:colors.line}));
      [[120,55],[150,88],[130,124],[188,68],[205,112],[405,52],[435,82],[390,128],[455,118],[355,70]].forEach(([x,y],i)=>svg.append(svgElement("circle",{cx:x,cy:y,r:6,fill:i<5?"#5877df":"#d15f7c",stroke:"#fff","stroke-width":1.5})));
      svg.append(svgElement("path",{d:"M105 145L445 35",stroke:"#405fc8","stroke-width":3}),svgElement("path",{d:"M105 125L445 15M105 165L445 55",fill:"none",stroke:"#405fc8","stroke-width":1.5,"stroke-dasharray":"6 5"}),svgElement("circle",{cx:188,cy:68,r:10,fill:"none",stroke:"#17243b","stroke-width":2}),svgElement("circle",{cx:355,cy:70,r:10,fill:"none",stroke:"#17243b","stroke-width":2}),svgElement("text",{x:280,y:18,fill:colors.ink,"text-anchor":"middle","font-size":9,"font-family":"sans-serif","font-weight":800},"MAXIMUM-MARGIN HYPERPLANE"));
    } else if (title.includes("PCA") || title.includes("Principal")) {
      svg.append(svgElement("rect",{x:70,y:28,width:420,height:128,rx:8,fill:"#fff",opacity:.7,stroke:colors.line}));
      [[145,65],[170,74],[195,88],[220,104],[240,118],[270,124],[310,132],[350,137],[390,142],[430,146],[470,148]].forEach(([x,y],i)=>svg.append(svgElement("circle",{cx:x,cy:y,r:5,fill:"#5877df",opacity:.55+i*.03})));
      svg.append(svgElement("path",{d:"M105 45L450 152",stroke:"#d15f7c","stroke-width":3,"stroke-linecap":"round"}),svgElement("path",{d:"m442 151 9 2-5 8",fill:"none",stroke:"#d15f7c","stroke-width":3}),svgElement("text",{x:280,y:18,fill:colors.ink,"text-anchor":"middle","font-size":9,"font-family":"sans-serif","font-weight":800},"PC1: maximum variance · PC2: orthogonal"));
    } else if (title.includes("Gradient") || title.includes("Descent")) {
      svg.append(svgElement("path",{d:"M82 145C125 40 170 160 230 74C290 0 330 130 390 78C430 43 478 92 520 30",fill:"none",stroke:"#5877df","stroke-width":3}));
      [[82,145],[170,160],[230,74],[330,130],[390,78],[478,92],[520,30]].forEach(([x,y],i)=>svg.append(svgElement("circle",{cx:x,cy:y,r:i===4?7:4,fill:i===4?"#39a07b":"#d15f7c",stroke:"#fff","stroke-width":2})));
      svg.append(svgElement("path",{d:"M478 92l-88-14",stroke:"#39a07b","stroke-width":2,"stroke-dasharray":"4 3"}),svgElement("text",{x:280,y:18,fill:colors.ink,"text-anchor":"middle","font-size":9,"font-family":"sans-serif","font-weight":800},"LOSS LANDSCAPE · GRADIENT STEPS"));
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
    if (title.includes("CNN") || title.includes("Convolution")) {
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
      xs.forEach((x,layer)=>{sizes[layer].forEach((_,node)=>{const y=42+node*(100/(sizes[layer]-1||1));svg.append(svgElement("circle",{cx:x,cy:y,r:8,fill:layer===3?"#d15f7c":"#5877df",stroke:"#fff","stroke-width":2}))});});
      for(let a=0;a<sizes[0];a++)for(let b=0;b<sizes[1];b++)svg.append(svgElement("line",{x1:93,y1:42+a*50,x2:222,y2:42+b*25,stroke:"#c5cfed","stroke-width:.8}));
      ["INPUT","HIDDEN","HIDDEN","OUTPUT"].forEach((label,i)=>svg.append(svgElement("text",{x:xs[i],y:174,fill:colors.ink,"text-anchor":"middle","font-size:8,"font-family":"sans-serif","font-weight":800},label)));
    } else {
      const points = [[90,92],[280,45],[470,92]];
      [[0,1],[1,2],[0,2]].forEach(([a,b])=>svg.append(svgElement("path",{d:`M${points[a][0]} ${points[a][1]}L${points[b][0]} ${points[b][1]}`,stroke:colors.line,"stroke-width":3})));
      points.forEach(([cx,cy],index)=>{svg.append(svgElement("circle",{cx,cy,r:30,fill:"#fff",stroke:colors.line,"stroke-width":3}),svgElement("text",{x:cx,y:cy+56,fill:colors.ink,"text-anchor":"middle","font-size:11,"font-family":"sans-serif","font-weight:700},[first,second,third][index]))});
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
    } else {
      const labels=[first,second,third];
      labels.forEach((label,column)=>{svg.append(svgElement("text",{x:154+column*128,y:36,fill:colors.ink,"text-anchor":"middle","font-size":11,"font-family":"sans-serif","font-weight":700},label));for(let row=0;row<3;row++)svg.append(svgElement("rect",{x:108+column*128,y:51+row*33,width:92,height:24,rx:5,fill:(row+column)%2?"#fff":colors.fill,stroke:colors.line,"stroke-width":1.5}))});
    }
  } else if (concept[3] === "tree") {
    const title=concept[0];
    if(title.includes("Decision Tree")||title==="Hierarchical Clustering"||title==="Searching Algorithms"||title.includes("Search")) {
      svg.append(svgElement("path",{d:"M280 64v28M280 92H116v24m164-24h164v24M116 116v20m164-20v20m164-20v20",fill:"none",stroke:colors.line,"stroke-width":3,"stroke-linecap":"round"}));
      drawDiagramNode(svg,188,22,184,42,title.includes("Decision")?"Feature X <= 0.5":"Search state",colors,{fontSize:11});
      drawDiagramNode(svg,36,116,160,42,title.includes("Decision")?"Leaf: Class A":"Unvisited branch",colors,{fontSize:10});
      drawDiagramNode(svg,364,116,160,42,title.includes("Decision")?"Leaf: Class B":"Goal / prune",colors,{fontSize:10});
      svg.append(svgElement("text",{x:188,y:106,fill:"#39a07b","text-anchor":"middle","font-size:9,"font-family":"sans-serif","font-weight":800},"True"),svgElement("text",{x:372,y:106,fill:"#d15f7c","text-anchor":"middle","font-size:9,"font-family":"sans-serif","font-weight":800},"False"));
    } else {
      svg.append(svgElement("path",{d:"M280 64v27M280 91H115v22m165-22h165v22",fill:"none",stroke:colors.line,"stroke-width":3,"stroke-linecap":"round"}));
      drawDiagramNode(svg,188,24,184,42,first,colors);
      drawDiagramNode(svg,35,115,160,42,second,colors);
      drawDiagramNode(svg,365,115,160,42,third,colors);
    }
  } else if (concept[3] === "cycle") {
    const title=concept[0];
    if(title.includes("Reinforcement")||title.includes("Q-Learning")||title.includes("Policy")) {
      drawDiagramNode(svg,55,58,145,58,"AGENT",colors,{fontSize:12});
      drawDiagramNode(svg,360,58,145,58,"ENVIRONMENT",colors,{fill:colors.fill,fontSize:11});
      svg.append(
        svgElement("path",{d:"M202 75h155m-12-8 12 8-12 8",fill:"none",stroke:"#5877df","stroke-width":3,"stroke-linecap":"round"}),
        svgElement("path",{d:"M357 105H202m12-8-12 8 12 8",fill:"none",stroke:"#d15f7c","stroke-width":3,"stroke-linecap":"round"}),
        svgElement("text",{x:280,y:62,fill:colors.ink,"text-anchor":"middle","font-size:9,"font-family":"sans-serif","font-weight":800},"ACTION"),
        svgElement("text",{x:280,y:128,fill:colors.ink,"text-anchor":"middle","font-size:9,"font-family":"sans-serif","font-weight":800},"STATE + REWARD"),
      );
    } else if(title.includes("RNN")||title.includes("LSTM")||title.includes("GRU")||title.includes("Recurrent")) {
      ["xₜ₋₁","xₜ","xₜ₊₁"].forEach((x,i)=>{const cx=120+i*160;drawDiagramNode(svg,cx-55,69,110,52,`${x}\n→ hₜ`,colors,{fontSize:10});if(i<2)svg.append(svgElement("path",{d:`M${cx+57} 95h48m-8-7 8 7-8 7`,fill:"none",stroke:colors.accent,"stroke-width":2.5}))});
      svg.append(svgElement("path",{d:"M174 55C250 25 330 25 422 55",fill:"none",stroke:"#39a07b","stroke-width":2,"stroke-dasharray":"5 4"}),svgElement("text",{x:280,y:18,fill:colors.ink,"text-anchor":"middle","font-size:9,"font-family":"sans-serif","font-weight":800},"HIDDEN STATE LOOP"));
    } else if(title.includes("Gradient")||title.includes("SGD")||title.includes("Batch")) {
      svg.append(svgElement("path",{d:"M45 145H515",stroke:colors.ink,"stroke-width:1.5}),svgElement("path",{d:"M80 132C130 110 170 45 245 72S360 145 470 55",fill:"none",stroke:colors.accent,"stroke-width":3}));
      [[80,132],[170,45],[245,72],[360,145],[470,55]].forEach(([x,y],i)=>svg.append(svgElement("circle",{cx:x,cy:y,r:i===3?7:4,fill:i===3?"#39a07b":colors.accent,stroke:"#fff","stroke-width":2})));
      svg.append(svgElement("text",{x:280,y:18,fill:colors.ink,"text-anchor":"middle","font-size:9,"font-family":"sans-serif","font-weight":800},"SAMPLE → ESTIMATE GRADIENT → UPDATE WEIGHTS"));
    } else {
      const positions=[[22,68],[207,26],[393,98]];
      svg.append(svgElement("path",{d:"M170 79 207 65m145 27 41 20M407 91 352 54M206 46 170 64",fill:"none",stroke:colors.line,"stroke-width":3,"stroke-linecap":"round"}));
      [first,second,third].forEach((label,index)=>drawDiagramNode(svg,positions[index][0],positions[index][1],145,44,label,colors,{fontSize:11}));
    }
  } else if (concept[3] === "tokens") {
    const title=concept[0];
    const words=title.includes("NER")||title.includes("Named Entity")?["Paris","NOUN","LOC"]:["The","data","pipeline"];
    words.forEach((word,index)=>{const w=index===1?70:62,x=35+index*82;svg.append(svgElement("rect",{x,y:48,width:w,height:38,rx:19,fill:index===1?colors.fill:"#fff",stroke:colors.line,"stroke-width":1.5}),svgElement("text",{x:x+w/2,y:72,fill:colors.ink,"text-anchor":"middle","font-size:11,"font-family":"sans-serif","font-weight:700},word),svgElement("text",{x:x+w/2,y:104,fill:colors.accent,"text-anchor":"middle","font-size:8,"font-family":"sans-serif","font-weight:800},["TEXT","TOKEN","TAG"][index]))});
    svg.append(svgElement("path",{d:"M300 67h30m-8-7 8 7-8 7",stroke:colors.accent,"stroke-width":2.5,"stroke-linecap":"round"}));
    drawDiagramNode(svg,342,48,170,58,title.includes("Prompt")?"PROMPT + CONTEXT":"EMBEDDING / OUTPUT",colors,{fill:colors.fill,fontSize:10});
  } else if (concept[3] === "bayes") {
    svg.append(
      svgElement("path", { d: "M166 92h53m122 0h53", stroke: colors.line, "stroke-width": 3, "stroke-linecap": "round" }),
      svgElement("path", { d: "m211 84 9 8-9 8m123-16 9 8-9 8", fill: "none", stroke: colors.accent, "stroke-width": 2.5, "stroke-linecap": "round", "stroke-linejoin": "round" }),
    );
    drawDiagramNode(svg, 20, 59, 145, 64, first, colors);
    drawDiagramNode(svg, 207, 59, 145, 64, second, colors, { fill: colors.fill });
    drawDiagramNode(svg, 395, 59, 145, 64, third, colors);
  } else if (concept[3] === "compare") {
    drawDiagramNode(svg, 30, 55, 205, 72, first, colors, { fill: "#fff" });
    drawDiagramNode(svg, 325, 55, 205, 72, third, colors, { fill: colors.fill });
    svg.append(svgElement("text", { x: 280, y: 99, fill: colors.accent, "text-anchor": "middle", "font-size": 15, "font-family": "sans-serif", "font-weight": 800 }, second));
  } else {
    drawDiagramNode(svg, 20, 58, 155, 64, first, colors);
    drawDiagramNode(svg, 202, 58, 155, 64, second, colors, { fill: colors.fill });
    drawDiagramNode(svg, 385, 58, 155, 64, third, colors);
    svg.append(
      svgElement("path", { d: "M176 90h24m-8-7 8 7-8 7m158-7h24m-8-7 8 7-8 7", fill: "none", stroke: colors.accent, "stroke-width": 2.5, "stroke-linecap": "round", "stroke-linejoin": "round" }),
    );
  }
  return svg;
}

function renderConcepts() {
  const query = elements.conceptSearch.value.trim().toLocaleLowerCase();
  const matches = concepts.filter((concept) =>
    concept.slice(0, 3).join(" ").toLocaleLowerCase().includes(query),
  );
  elements.conceptStatus.textContent = query
    ? `${matches.length} of ${concepts.length} concepts`
    : `${concepts.length} concepts · alphabetical order`;
  elements.conceptList.replaceChildren();

  if (!matches.length) {
    const empty = document.createElement("p");
    empty.className = "concept-empty";
    empty.textContent = "No concepts match your search.";
    elements.conceptList.append(empty);
    return;
  }

  const palette = {
    "Foundations": { background: "#f0f3ff", fill: "#e8edff", line: "#a9b9f4", ink: "#405fc8", accent: "#5877df" },
    "Statistics & Probability": { background: "#f4f6ff", fill: "#e8edff", line: "#a9b9f4", ink: "#405fc8", accent: "#5877df" },
    "Artificial Intelligence": { background: "#f5f1fc", fill: "#eee5f9", line: "#c5a9e3", ink: "#7752a0", accent: "#8e62bd" },
    "Data Analytics": { background: "#eef9f4", fill: "#e2f4ec", line: "#9bcfb9", ink: "#287858", accent: "#39a07b" },
    "Machine Learning": { background: "#fff4f6", fill: "#ffe8ed", line: "#e8a8b7", ink: "#a3455c", accent: "#d15f7c" },
    "Deep Learning": { background: "#f5f1fc", fill: "#eee5f9", line: "#c5a9e3", ink: "#7752a0", accent: "#8e62bd" },
    "Natural Language Processing": { background: "#fff7eb", fill: "#fff0d9", line: "#e8c68d", ink: "#986d27", accent: "#ce963d" },
  };

  matches.forEach((concept) => {
    const index = concepts.indexOf(concept);
    const detailsId = `concept-details-${index}`;
    const card = document.createElement("article");
    card.className = "flashcard";
    if (expandedConcept === concept[0]) card.classList.add("expanded");
    const button = document.createElement("button");
    button.className = "flashcard-toggle";
    button.type = "button";
    button.dataset.conceptTitle = concept[0];
    button.setAttribute("aria-expanded", String(expandedConcept === concept[0]));
    button.setAttribute("aria-controls", detailsId);

    const title = document.createElement("span");
    title.className = "flashcard-title";
    title.textContent = concept[0];
    const meta = document.createElement("span");
    meta.className = "flashcard-meta";
    meta.textContent = concept[1];
    const icon = document.createElement("span");
    icon.className = "flashcard-icon";
    icon.setAttribute("aria-hidden", "true");
    icon.textContent = expandedConcept === concept[0] ? "−" : "+";
    button.append(title, meta, icon);

    const details = document.createElement("div");
    details.className = "flashcard-details";
    details.id = detailsId;
    details.hidden = expandedConcept !== concept[0];
    details.append(makeConceptIllustration(concept, palette[concept[1]]));
    const description = document.createElement("p");
    description.textContent = concept[2];
    details.append(description);
    card.append(button, details);
    elements.conceptList.append(card);
  });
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
  renderConcepts();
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

elements.conceptSearch.addEventListener("input", renderConcepts);

elements.conceptList.addEventListener("click", (event) => {
  const button = event.target.closest(".flashcard-toggle");
  if (!button) return;
  const activeTitle = button.dataset.conceptTitle;
  expandedConcept = expandedConcept === activeTitle ? "" : activeTitle;
  renderConcepts();
  for (const toggle of elements.conceptList.querySelectorAll(".flashcard-toggle")) {
    if (toggle.dataset.conceptTitle === activeTitle) {
      toggle.focus();
      break;
    }
  }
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
loadConcepts().catch((error) => {
  elements.conceptStatus.textContent = error.message;
});
