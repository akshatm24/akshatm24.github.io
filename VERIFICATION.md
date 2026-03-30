# Verification Notes

This portfolio revision was tightened to keep only claims that are directly supported by attached documents, public repo code, or printed notebook outputs.

## Thermal Conductivity Prediction

Source used:
- `assets/docs/thermal-conductivity-report.pdf`

Kept because supported by the compiled report:
- dataset size of 5,454 rows
- best stacked internal result `R2 = 0.9106`
- best classification result `Accuracy = 0.9172`, `Macro-F1 = 0.9177`
- matched external track with 74 rows
- weak external transfer result on the matched track

Changed:
- thermal wording now reflects both strong internal performance and weak external transfer
- thermal PDF asset updated to the compiled final version provided later

## Breaking Ice Into Business

Source used:
- `assets/docs/breaking-ice-into-business-report.pdf`

Kept because supported by the report:
- 36-month Excel financial model
- pricing-model comparison framing
- use of MRR, ARR, CAC, LTV, churn, and break-even concepts
- sample table values showing CAC moving from `100` to `75`
- sample table values showing `LTV:CAC` moving from `1.09` to `1.51`

Changed:
- removed the `Rs 5-10 Cr` market-opportunity claim because it was not clearly supported in the attached report text extraction used here

## Quantitative Analysis of Algo Trading

Sources used:
- `https://github.com/akshatm24/FAC_ALGORITHMICTRADING`
- public notebook code and printed outputs in the cloned repo

Kept because supported by notebook code:
- 8 implemented indicators: SMA, EMA, Bollinger Bands, RSI, MACD, Stochastic Oscillator, ATR, ADX
- custom backtester with capital tracking, stop-loss, take-profit, equity curve, and trade log
- notebook prints final capital, trade counts, drawdown, and Sharpe ratio

Changed:
- removed claims about short positions and trailing logic because the public notebook code inspected here did not support them
- avoided resume-only return metrics because repo outputs did not clearly confirm them

## Metro Operations Optimization

Sources used:
- `https://github.com/akshatm24/Metro-Optimisation`
- public notebook code and printed outputs in the cloned repo

Kept because supported by notebook outputs:
- route, trip, stop, and stop-time analysis
- heatmaps and route/line visuals built with Seaborn, Matplotlib, Plotly, and Folium
- peak-load stations including Kashmere Gate, Rajiv Chowk, and Mandi House
- interchange results including Kashmere Gate, Rajiv Chowk, Mandi House, and Central Secretariat
- terminal analysis highlighting Qutab Minar and Dwarka Sector 21

Changed:
- removed the `50k+` data-count claim because it was not explicitly supported in the notebook text reviewed here
- removed stronger optimization claims that were not directly backed by visible notebook outputs

## Resume and Profile Content

Source used:
- `assets/docs/akshat-mittal-resume.pdf`

Changed:
- removed resume-only ranking and score claims such as JEE metrics, scholarship selection rate, CPI, and SPI from the site copy
- kept the portfolio centered on verified project evidence rather than resume-only achievement numbers
