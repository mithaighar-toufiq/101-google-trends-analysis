# #101 Google Trends Analysis — Intermediate

Compare search-interest terms over 24 months with charts, statistics and computed insights — one offline HTML file.

**Honesty note:** The dataset is an **embedded SAMPLE dataset** with invented values. It is **not real Google Trends data** and no Google API is called.

## Features
- 10 sample terms (cricket, football, ai chatbot, python, javascript, biryani, monsoon, exams, iphone, yoga); compare up to 4 at once.
- Canvas line chart with 6/12/24-month ranges.
- Statistics per term: average, peak + peak month, latest value, second-half vs first-half growth.
- Insights computed from the data (highest average, fastest growing, per-term peaks).
- Validation (unknown term, duplicates, max 4), empty states, selection saved in localStorage.

## Run
Open `index.html` in any browser (works from `file://`, fully offline).

## Tech
Vanilla HTML/CSS/JavaScript, Canvas 2D, localStorage.

## Limits
- Only the 10 embedded sample terms exist; arbitrary real-world terms cannot be looked up offline.
- Values are illustrative (0–100 index), not measured search volume.

Built by MITHAIGHAR TOUFIQ
