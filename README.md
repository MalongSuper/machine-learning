# Machine Learning Studio

An interactive introduction to machine learning with dataset exploration.
The home screen includes the Machine Learning Studio cover and shortcuts to
Key Concepts, the custom-data playground, the Machine Learning Playground for
real-world datasets, and the Deep Learning, Computer Vision, NLP, and AI
Playgrounds. Key Concepts provides a separate
filter for every unique concept tag: Artificial Intelligence, Data Analytics,
Deep Learning, Foundations, Machine Learning, Natural Language Processing, and
Statistics & Probability. Opening a flashcard shows an article with an
explanation and SVG illustration. The Machine Learning Playground accepts custom
data, CSV uploads, Kaggle, and Hugging Face datasets,
with 10-row table paging, column quality, filtering,
and JavaScript-rendered visualizations. Filters support numeric comparisons and
unique-label selection for text columns; the table is followed by numeric score
summaries. Each source tab retains its loaded dataset;
custom data starts with 20 editable sample rows, and charts can limit plots to
100 samples by default (up to 1,000). The flashcard content lives in
`public/concepts.json`; the Artificial Intelligence section includes Heuristic
Functions illustrated with the 8-puzzle. Data Analytics includes an EDA pipeline,
and Foundations illustrates the hierarchy from machine code to higher-level
languages. The playground includes interactive visualizers for 8-puzzle, data
structures, data visualization, decision trees, graph theory, KMeans, KNN,
linear regression, Logistic and Softmax Regression, maze search, Naive Bayes,
reinforcement learning, sorting, SVM, TicTacToe Minimax, and tree structures.
Logistic and Softmax Regression share one entry with a model selector; SVM
opens its own simulator.

## Prediction Studio (React)

The ML Playground's test-prediction visualizations are powered by a React
component tree (`frontend/`: `PredictionStudio`, `VizCanvas`,
`SampleInspector`, `AlgorithmDetails`) bundled with Vite into
`public/prediction-studio/`. It renders algorithm-specific evidence from the
fitted scikit-learn model (decision surfaces, tree paths, per-tree/per-stage
predictions, KNN neighbours, Naive Bayes log-likelihoods, SVM support
vectors/margins, MLP activations, GMM ellipses, dendrograms) and honestly
labels heuristic out-of-sample assignments for DBSCAN and Agglomerative
Clustering, which have no native `predict()`. If the React bundle is absent
the page falls back to the legacy canvas visualization.

Rebuild it after changing anything under `frontend/`:

```sh
npm install
npm run build:studio
npm run dev
```

`npm run dev:studio` starts the Vite dev server for the studio in isolation.

## Run the app

Requires Node.js 18 or later. From the project root:

```sh
npm run dev
```

Open the URL printed by the server (by default, <http://localhost:3000>). In a
workspace, upload a CSV, try any CSV in `datasets/`, page through 20 rows at a
time, review dataset dimensions and missing values, and mark a target column.

Hugging Face imports accept a public dataset ID such as
`cornell-movie-dialogs-corpus`; the explorer uses the first available split and
loads up to 10,000 rows. Kaggle imports accept an `owner/dataset-name` ID and
require `KAGGLE_USERNAME` and `KAGGLE_KEY` to be set in the environment where
the dev server runs. Kaggle credentials stay on the server and are not sent to
the browser. Remote imports are limited to CSV files up to 25 MB.
