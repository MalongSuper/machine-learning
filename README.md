# Machine Learning Studio

An interactive introduction to machine learning with dataset exploration.
Use the left navigation to visit Home, Introduction, and Simulator. Home
includes the Machine Learning Studio cover and shortcuts to concept learning,
data analysis, and model simulation. Introduction collects key machine learning
concepts in an alphabetized, searchable flashcard list with explanations and
SVG illustrations. The flashcard content lives in `public/concepts.json`, and
Simulator offers Supervised Learning, Unsupervised Learning, and Deep Learning
workspaces.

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
