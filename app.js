const state = {
  currentStock: STOCKS[0],
  currentRange: "1H",
  portfolio: JSON.parse(localStorage.getItem("pulsex-portfolio") || "[]")
};

const elements = {
  form: document.querySelector("#ticker-search"),
  input: document.querySelector("#search-input"),
  results: document.querySelector("#search-results"),
  exchangeLabel: document.querySelector("#exchange-label"),
  title: document.querySelector("#stock-title"),
  summary: document.querySelector("#stock-summary"),
  price: document.querySelector("#stock-price"),
  change: document.querySelector("#stock-change"),
  addButton: document.querySelector("#add-to-portfolio"),
  rangeButtons: document.querySelectorAll("[data-range]"),
  rangeLabel: document.querySelector("#range-label"),
  chartLine: document.querySelector("#chart-line"),
  chartArea: document.querySelector("#chart-area"),
  chartBenchmark: document.querySelector("#chart-benchmark"),
  metricsList: document.querySelector("#metrics-list"),
  analysisCopy: document.querySelector("#analysis-copy"),
  scoreBadge: document.querySelector("#score-badge"),
  newsList: document.querySelector("#news-list"),
  portfolioCount: document.querySelector("#portfolio-count"),
  portfolioList: document.querySelector("#portfolio-list"),
  clearPortfolio: document.querySelector("#clear-portfolio"),
  toast: document.querySelector("#toast")
};

function formatCurrency(value) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD"
  }).format(value);
}

function getStockByQuery(query) {
  const normalized = query.trim().toLowerCase();
  return STOCKS.find((stock) => {
    return stock.symbol.toLowerCase() === normalized || stock.name.toLowerCase().includes(normalized);
  });
}

function buildPath(values, width = 900, height = 380) {
  const min = Math.min(...values);
  const max = Math.max(...values);
  const paddingX = 50;
  const paddingY = 44;
  const usableWidth = width - paddingX * 2;
  const usableHeight = height - paddingY * 2;
  const spread = max - min || 1;

  return values.map((value, index) => {
    const x = paddingX + (index / (values.length - 1)) * usableWidth;
    const y = height - paddingY - ((value - min) / spread) * usableHeight;
    return [x, y];
  });
}

function pointsToSmoothPath(points) {
  return points.reduce((path, point, index) => {
    if (index === 0) return `M${point[0]} ${point[1]}`;

    const previous = points[index - 1];
    const controlX = (previous[0] + point[0]) / 2;
    return `${path} C${controlX} ${previous[1]}, ${controlX} ${point[1]}, ${point[0]} ${point[1]}`;
  }, "");
}

function renderChart() {
  const values = state.currentStock.ranges[state.currentRange];
  const benchmark = values.map((value, index) => value * (0.985 + index * 0.002));
  const points = buildPath(values);
  const benchmarkPoints = buildPath(benchmark);
  const linePath = pointsToSmoothPath(points);
  const areaPath = `${linePath} L850 336 L50 336 Z`;

  elements.chartLine.setAttribute("d", linePath);
  elements.chartArea.setAttribute("d", areaPath);
  elements.chartBenchmark.setAttribute("d", pointsToSmoothPath(benchmarkPoints));
  elements.rangeLabel.textContent = `Rango seleccionado: ${state.currentRange}`;
}

function renderMetrics() {
  elements.metricsList.innerHTML = Object.entries(state.currentStock.metrics)
    .map(([label, value]) => `<div><dt>${label}</dt><dd>${value}</dd></div>`)
    .join("");
}

function renderAnalysis() {
  const paragraphs = state.currentStock.analysis.map((item) => `<p>${item}</p>`).join("");
  const thesis = state.currentStock.thesis.map((item) => `<li>${item}</li>`).join("");
  elements.analysisCopy.innerHTML = `${paragraphs}<ul class="thesis-list">${thesis}</ul>`;
  elements.scoreBadge.textContent = `Score ${state.currentStock.score}`;
}

function renderNews() {
  elements.newsList.innerHTML = state.currentStock.news
    .map(([headline, source]) => {
      return `
        <article class="news-card">
          <div class="news-thumb" aria-hidden="true"></div>
          <div>
            <h3>${headline}</h3>
            <p>${source}</p>
          </div>
        </article>
      `;
    })
    .join("");
}

function renderPortfolio() {
  elements.portfolioCount.textContent = state.portfolio.length;

  if (state.portfolio.length === 0) {
    elements.portfolioList.innerHTML = `<p class="empty-state">Aún no hay acciones guardadas. Añade una empresa para empezar a construir tu portafolio.</p>`;
    return;
  }

  elements.portfolioList.innerHTML = state.portfolio
    .map((symbol) => {
      const stock = STOCKS.find((item) => item.symbol === symbol);
      const changeClass = stock.change >= 0 ? "positive" : "negative";
      const sign = stock.change >= 0 ? "+" : "";

      return `
        <button class="portfolio-card" type="button" data-symbol="${stock.symbol}">
          <strong>${stock.symbol}</strong>
          <span>${stock.name}</span>
          <p class="${changeClass}">${sign}${stock.change}%</p>
        </button>
      `;
    })
    .join("");
}

function persistPortfolio() {
  localStorage.setItem("pulsex-portfolio", JSON.stringify(state.portfolio));
  renderPortfolio();
}

function showToast(message) {
  elements.toast.textContent = message;
  elements.toast.classList.add("visible");
  window.clearTimeout(showToast.timeoutId);
  showToast.timeoutId = window.setTimeout(() => {
    elements.toast.classList.remove("visible");
  }, 2600);
}

function renderStock() {
  const stock = state.currentStock;
  const changeClass = stock.change >= 0 ? "positive" : "negative";
  const sign = stock.change >= 0 ? "+" : "";
  const arrow = stock.change >= 0 ? "▲" : "▼";

  elements.exchangeLabel.textContent = `Live feed / ${stock.exchange} / ${stock.sector}`;
  elements.title.innerHTML = `${stock.name} <span>${stock.symbol}</span>`;
  elements.summary.textContent = stock.summary;
  elements.price.textContent = formatCurrency(stock.price);
  elements.change.textContent = `${arrow} ${sign}${stock.change}% hoy`;
  elements.change.className = changeClass;
  elements.input.value = stock.symbol;
  elements.addButton.textContent = state.portfolio.includes(stock.symbol) ? "Ya está en tu portafolio" : "Añadir al portafolio";

  renderChart();
  renderMetrics();
  renderAnalysis();
  renderNews();
}

function setCurrentStock(stock) {
  state.currentStock = stock;
  elements.results.classList.remove("visible");
  renderStock();
}

function renderSearchResults(query) {
  const normalized = query.trim().toLowerCase();

  if (!normalized) {
    elements.results.classList.remove("visible");
    elements.results.innerHTML = "";
    return;
  }

  const matches = STOCKS.filter((stock) => {
    return stock.symbol.toLowerCase().includes(normalized) || stock.name.toLowerCase().includes(normalized);
  });

  elements.results.innerHTML = matches.length
    ? matches.map((stock) => `<button class="search-result" type="button" data-symbol="${stock.symbol}"><strong>${stock.symbol}</strong><span>${stock.name}</span></button>`).join("")
    : `<div class="search-result"><strong>Sin resultados</strong><span>Prueba AAPL, TSLA, NVDA o MSFT</span></div>`;

  elements.results.classList.add("visible");
}

elements.form.addEventListener("submit", (event) => {
  event.preventDefault();
  const stock = getStockByQuery(elements.input.value);

  if (!stock) {
    showToast("No encontramos ese ticker todavía. Prueba AAPL, TSLA, NVDA o MSFT.");
    return;
  }

  setCurrentStock(stock);
});

elements.input.addEventListener("input", (event) => {
  renderSearchResults(event.target.value);
});

elements.results.addEventListener("click", (event) => {
  const button = event.target.closest("[data-symbol]");
  if (!button) return;

  const stock = STOCKS.find((item) => item.symbol === button.dataset.symbol);
  setCurrentStock(stock);
});

elements.rangeButtons.forEach((button) => {
  button.addEventListener("click", () => {
    elements.rangeButtons.forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    state.currentRange = button.dataset.range;
    renderChart();
  });
});

elements.addButton.addEventListener("click", () => {
  const symbol = state.currentStock.symbol;

  if (state.portfolio.includes(symbol)) {
    showToast(`${symbol} ya estaba guardada.`);
    return;
  }

  state.portfolio.push(symbol);
  persistPortfolio();
  renderStock();
  showToast(`${symbol} se añadió al portafolio.`);
});

elements.portfolioList.addEventListener("click", (event) => {
  const button = event.target.closest("[data-symbol]");
  if (!button) return;

  const stock = STOCKS.find((item) => item.symbol === button.dataset.symbol);
  setCurrentStock(stock);
  window.scrollTo({ top: 0, behavior: "smooth" });
});

elements.clearPortfolio.addEventListener("click", () => {
  state.portfolio = [];
  persistPortfolio();
  renderStock();
  showToast("Portafolio limpio.");
});

document.addEventListener("click", (event) => {
  if (!event.target.closest(".ticker-search")) {
    elements.results.classList.remove("visible");
  }
});

renderStock();
renderPortfolio();
