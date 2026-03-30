const projectData = {
  thermal: {
    kicker: "Professor-guided research | IIT Kanpur",
    title: "Thermal Conductivity Prediction at 300K",
    summary:
      "This project focused on building an interpretable machine learning pipeline for TC_300 prediction while keeping the workflow leakage-safe, reproducible, and explicit about where internal performance did and did not transfer externally.",
    highlights: [
      "Worked on 5,454 labeled materials and cleaned the feature space with correlation checks, descriptor pruning, and strict preprocessing rules.",
      "Built and tuned a stacked ensemble combining Random Forest, Extra Trees, and Gradient Boosting to improve internal predictive performance.",
      "Benchmarked low, medium, and high TC category classification, with Gradient Boosting Classifier emerging as the best classifier in the report.",
      "Ran a matched external track using Citrine-linked Materials Project rows and kept the weak transfer result visible in the final write-up.",
      "Used permutation importance and PDP-based interpretation to connect model behavior back to physical-feature trends."
    ],
    metrics: [
      "Best stacked internal model: R2 0.9106, RMSE 4.0788, MAE 1.0490",
      "Best classifier: Accuracy 0.9172, Macro-F1 0.9177",
      "Matched external track: 74 rows, ExtraTrees test R2 -0.0325"
    ],
    links: [
      {
        label: "Open thermal report",
        href: "assets/docs/thermal-conductivity-report.pdf"
      }
    ]
  },
  business: {
    kicker: "ICG, IIT Kanpur | Summer project",
    title: "Breaking Ice Into Business",
    summary:
      "A strategy and finance project focused on whether a subscription model could create a scalable business, using consulting frameworks and an Excel model rather than intuition alone.",
    highlights: [
      "Applied SWOT, PESTEL, Porter's Five Forces, and the Ansoff Matrix to structure the market and growth analysis.",
      "Compared flat-rate, tiered, usage-based, per-added-module, and per-user pricing structures.",
      "Built a 36-month Excel financial model around MRR, ARR, CAC, LTV, churn, and break-even behavior.",
      "Included cost-benefit and break-even framing to connect subscription strategy with profitability discipline.",
      "Documented the logic in a report that moves from consulting basics to concrete subscription-model economics."
    ],
    metrics: [
      "The report explicitly includes TAM, SAM, SOM, pricing models, MRR, ARR, CAC, LTV, and churn sections",
      "Sample 6-month table shows CAC falling from Rs 100 to Rs 75",
      "Sample 6-month table shows LTV:CAC improving from 1.09 to 1.51"
    ],
    links: [
      {
        label: "Open end-term report",
        href: "assets/docs/breaking-ice-into-business-report.pdf"
      }
    ]
  },
  trading: {
    kicker: "FAC, IIT Kanpur | Winter project",
    title: "Quantitative Analysis of Algo Trading",
    summary:
      "A quantitative finance project centered on turning technical indicators into programmable trading logic, then validating that logic with a custom backtesting workflow instead of surface-level chart reading.",
    highlights: [
      "Implemented indicator pipelines for SMA, EMA, Bollinger Bands, RSI, MACD, Stochastic Oscillator, ATR, and ADX on TCS market data.",
      "Built signal-generation functions that combine indicator behavior into buy and sell decisions.",
      "Created a backtesting engine with capital tracking, stop-loss, take-profit, equity-curve logging, and trade logs.",
      "Evaluated the strategy on 2023 TCS data using notebook outputs for final capital, trade counts, drawdown, and Sharpe."
    ],
    metrics: [
      "The public notebooks clearly implement 8 technical indicators across the FAC workflow",
      "The backtest notebook prints final capital, total trades, drawdown, and Sharpe ratio",
      "Current repo evidence supports a long-only engine with stop-loss and take-profit logic"
    ],
    links: [
      {
        label: "Open GitHub repo",
        href: "https://github.com/akshatm24/FAC_ALGORITHMICTRADING"
      }
    ]
  },
  metro: {
    kicker: "Product Club, IIT Kanpur | Summer project",
    title: "Metro Operations Optimization",
    summary:
      "This project treated the Delhi Metro as an operations system: parse route and stop-time data, locate crowding and interchange pressure, then turn the findings into actionable visual analysis.",
    highlights: [
      "Worked across route, stop, trip, and stop-time data to analyze Delhi Metro flow from multiple angles.",
      "Built heatmaps, line maps, and station visuals using Seaborn, Matplotlib, Plotly, and Folium.",
      "Notebook outputs identified overloaded stations and interchange hubs such as Kashmere Gate, Rajiv Chowk, Mandi House, and Central Secretariat.",
      "Terminal and route-density analysis helped frame operational bottlenecks and route-planning pressure points."
    ],
    metrics: [
      "Peak-load output ranks Kashmere Gate at 569, Rajiv Chowk at 484, and Mandi House at 443 train counts",
      "Interchange output shows Kashmere Gate at 12 routes, with Rajiv Chowk, Mandi House, and Central Secretariat at 8",
      "Terminal analysis highlights Qutab Minar and Dwarka Sector 21 among the most frequent endpoints"
    ],
    links: [
      {
        label: "Open GitHub repo",
        href: "https://github.com/akshatm24/Metro-Optimisation"
      }
    ]
  }
};

const cycleWords = ["materials", "finance", "AI workflows", "systems"];
const heroCycle = document.getElementById("heroCycle");
const progressLine = document.getElementById("progressLine");
const projectPanel = document.getElementById("projectPanel");
const panelKicker = document.getElementById("panelKicker");
const panelTitle = document.getElementById("panelTitle");
const panelSummary = document.getElementById("panelSummary");
const panelHighlights = document.getElementById("panelHighlights");
const panelMetrics = document.getElementById("panelMetrics");
const panelLinks = document.getElementById("panelLinks");

let activeWord = 0;

function updateProgress() {
  const scrollable = document.documentElement.scrollHeight - window.innerHeight;
  const progress = scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0;
  progressLine.style.width = `${Math.min(progress, 100)}%`;
}

function cycleHeroWord() {
  if (!heroCycle) return;
  activeWord = (activeWord + 1) % cycleWords.length;
  heroCycle.textContent = cycleWords[activeWord];
}

function createListItems(items) {
  return items.map((item) => {
    const li = document.createElement("li");
    li.textContent = item;
    return li;
  });
}

function openPanel(projectKey) {
  const project = projectData[projectKey];
  if (!project) return;

  panelKicker.textContent = project.kicker;
  panelTitle.textContent = project.title;
  panelSummary.textContent = project.summary;

  panelHighlights.replaceChildren(...createListItems(project.highlights));
  panelMetrics.replaceChildren(...createListItems(project.metrics));

  const links = project.links.map((link) => {
    const anchor = document.createElement("a");
    anchor.className = "button button-secondary";
    anchor.href = link.href;
    anchor.target = "_blank";
    anchor.rel = "noreferrer";
    anchor.textContent = link.label;
    return anchor;
  });
  panelLinks.replaceChildren(...links);

  projectPanel.classList.add("is-open");
  projectPanel.setAttribute("aria-hidden", "false");
  document.body.classList.add("panel-open");
}

function closePanel() {
  projectPanel.classList.remove("is-open");
  projectPanel.setAttribute("aria-hidden", "true");
  document.body.classList.remove("panel-open");
}

document.querySelectorAll("[data-open-project]").forEach((button) => {
  button.addEventListener("click", () => openPanel(button.dataset.openProject));
});

document.querySelectorAll("[data-close-panel]").forEach((button) => {
  button.addEventListener("click", closePanel);
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && projectPanel.classList.contains("is-open")) {
    closePanel();
  }
});

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.16 }
);

document.querySelectorAll(".reveal").forEach((element) => observer.observe(element));

window.addEventListener("scroll", updateProgress, { passive: true });
window.addEventListener("load", updateProgress);
window.setInterval(cycleHeroWord, 1800);
