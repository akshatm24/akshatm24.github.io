const projectData = {
  thermal: {
    kicker: "Professor-guided research | IIT Kanpur",
    title: "Thermal Conductivity Prediction at 300K",
    summary:
      "This project focused on building an interpretable machine learning pipeline for TC_300 prediction while keeping the workflow leakage-safe, reproducible, and defensible under academic review.",
    highlights: [
      "Worked on 5,454 labeled materials and cleaned the feature space with correlation checks, descriptor pruning, and strict preprocessing rules.",
      "Built and tuned a stacked ensemble combining Random Forest, Extra Trees, and Gradient Boosting to improve internal predictive performance.",
      "Added a classification block for low, medium, and high conductivity bands plus an external transfer benchmark to stress-test generalization.",
      "Used matminer-derived features, permutation importance, and partial dependence plots to make model behavior more interpretable."
    ],
    metrics: [
      "Best internal model: R2 0.9106, RMSE 4.0788, MAE 1.0490",
      "Best classification block: Accuracy 0.9072, Macro-F1 0.9079",
      "External benchmarking included MP- and AFLOW-linked checks instead of stopping at in-domain scores"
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
      "A strategy and finance project focused on whether a subscription model could create a scalable, profitable business, using consulting frameworks and a financial-modeling lens instead of intuition alone.",
    highlights: [
      "Applied SWOT, PESTEL, Porter's Five Forces, and the Ansoff Matrix to structure the market and growth analysis.",
      "Compared five pricing models including flat-rate, tiered, usage-based, per-user, and modular subscriptions.",
      "Built a 36-month Excel financial model around MRR, ARR, CAC, LTV, churn, and break-even behavior.",
      "Used Python workflows alongside the business analysis to support cleaner, data-driven reasoning."
    ],
    metrics: [
      "Estimated Rs 5-10 Cr market opportunity using TAM, SAM, and SOM analysis",
      "Modeled CAC reduction from Rs 100 to Rs 75",
      "Improved LTV:CAC from 1.09 to 1.51 in the financial scenario design"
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
      "A quantitative finance project centered on turning technical indicators into programmable trading logic, then validating that logic with a custom backtesting workflow rather than surface-level chart analysis.",
    highlights: [
      "Implemented indicator pipelines for SMA, EMA, Bollinger Bands, RSI, MACD, Stochastic Oscillator, ATR, and ADX on TCS market data.",
      "Built signal-generation functions to convert indicator behavior into actionable buy and sell triggers.",
      "Created a backtesting engine with capital tracking, stop-loss, take-profit, and trade logs to evaluate strategy outcomes.",
      "Extended the engine for short trades and trailing logic to simulate more realistic market behavior."
    ],
    metrics: [
      "Repo centers on rule-based signal generation plus backtesting on 2023 TCS data",
      "Resume summary: 40+ buy and sell triggers evaluated across the indicator set",
      "Custom capital and risk controls built directly in Python instead of relying on a packaged backtester"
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
      "This project treated the Delhi Metro as an operations system: parse the GTFS data, locate crowding and interchange pressure, then convert the findings into concrete scheduling and passenger-flow recommendations.",
    highlights: [
      "Cleaned and explored 50k+ GTFS records covering routes, stops, trips, and stop-times.",
      "Built heatmaps, line maps, and congestion visualizations using Seaborn, Matplotlib, Plotly, and Folium.",
      "Identified overloaded stations and interchange hubs such as Kashmere Gate, Rajiv Chowk, Mandi House, and Central Secretariat.",
      "Combined data analysis with global metro-system research to recommend higher peak-hour frequency, short-loop trains, and last-mile integration."
    ],
    metrics: [
      "Peak crowding surfaced strongly around 8-10 AM and 6-8 PM",
      "Notebook outputs flagged Kashmere Gate, Rajiv Chowk, and Mandi House among the highest-load stations",
      "Final recommendations targeted 20-24 trains per hour in peak windows plus 15-20% congestion reduction potential"
    ],
    links: [
      {
        label: "Open GitHub repo",
        href: "https://github.com/akshatm24/Metro-Optimisation"
      }
    ]
  }
};

const cycleWords = ["materials", "markets", "mobility", "strategy"];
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
