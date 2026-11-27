# Machine Learning Studio

An interactive introduction to machine learning with dataset exploration.
Choose Supervised Learning, Unsupervised Learning, or Deep Learning to open a
workspace with dataset selection on the left and a blank model workflow area on
the right.

## Run the app

Requires Node.js 18 or later. From the project root:

```sh
npm run dev
```

Open the URL printed by the server (by default, <http://localhost:3000>). The
menu introduces machine learning and its goal of generalization, then lets you
choose a learning type. In a workspace, upload a CSV, try any CSV in `datasets/`,
page through 20 rows at a time, review dataset dimensions and missing values,
and mark a target column.

Hugging Face imports accept a public dataset ID such as
`cornell-movie-dialogs-corpus`; the explorer uses the first available split and
loads up to 10,000 rows. Kaggle imports accept an `owner/dataset-name` ID and
require `KAGGLE_USERNAME` and `KAGGLE_KEY` to be set in the environment where
the dev server runs. Kaggle credentials stay on the server and are not sent to
the browser. Remote imports are limited to CSV files up to 25 MB.
