// ==========================================
// 1. 維度模型示範資料（呈現 Sales Amount vs Sales Amount by Due Date 交錯波動）
// ==========================================
const PERIODS = [
  { year: 2018, month: 1, key: "2018-01", label: "1月", fyLabel: "FY18 Q2", salesFactor: 1.18, dueFactor: 0.76, qtyFactor: 0.88 },
  { year: 2018, month: 2, key: "2018-02", label: "2月", fyLabel: "FY18 Q2", salesFactor: 0.42, dueFactor: 0.68, qtyFactor: 0.74 },
  { year: 2018, month: 4, key: "2018-04", label: "4月", fyLabel: "FY18 Q3", salesFactor: 1.02, dueFactor: 0.65, qtyFactor: 0.86 },
  { year: 2018, month: 6, key: "2018-06", label: "6月", fyLabel: "FY18 Q4", salesFactor: 0.82, dueFactor: 0.56, qtyFactor: 0.80 },
  { year: 2018, month: 9, key: "2018-09", label: "9月", fyLabel: "FY19 Q1", salesFactor: 1.05, dueFactor: 0.96, qtyFactor: 0.98 },
  { year: 2018, month: 11, key: "2018-11", label: "11月", fyLabel: "FY19 Q2", salesFactor: 0.68, dueFactor: 0.98, qtyFactor: 0.92 },
  { year: 2018, month: 12, key: "2018-12", label: "12月", fyLabel: "FY19 Q2", salesFactor: 0.96, dueFactor: 0.85, qtyFactor: 0.95 },

  { year: 2019, month: 1, key: "2019-01", label: "1月", fyLabel: "FY19 Q3", salesFactor: 0.62, dueFactor: 0.66, qtyFactor: 0.84 },
  { year: 2019, month: 2, key: "2019-02", label: "2月", fyLabel: "FY19 Q3", salesFactor: 0.84, dueFactor: 0.65, qtyFactor: 1.24 },
  { year: 2019, month: 3, key: "2019-03", label: "3月", fyLabel: "FY19 Q3", salesFactor: 0.64, dueFactor: 0.80, qtyFactor: 0.96 },
  { year: 2019, month: 6, key: "2019-06", label: "6月", fyLabel: "FY19 Q4", salesFactor: 0.94, dueFactor: 0.84, qtyFactor: 1.05 },
  { year: 2019, month: 9, key: "2019-09", label: "9月", fyLabel: "FY20 Q1", salesFactor: 1.38, dueFactor: 1.16, qtyFactor: 1.26 },
  { year: 2019, month: 10, key: "2019-10", label: "10月", fyLabel: "FY20 Q2", salesFactor: 1.32, dueFactor: 1.42, qtyFactor: 1.32 },
  { year: 2019, month: 12, key: "2019-12", label: "12月", fyLabel: "FY20 Q2", salesFactor: 1.35, dueFactor: 1.18, qtyFactor: 1.28 },

  { year: 2020, month: 1, key: "2020-01", label: "1月", fyLabel: "FY20 Q3", salesFactor: 1.26, dueFactor: 1.34, qtyFactor: 1.24 },
  { year: 2020, month: 3, key: "2020-03", label: "3月", fyLabel: "FY20 Q3", salesFactor: 1.16, dueFactor: 1.28, qtyFactor: 1.21 },
  { year: 2020, month: 5, key: "2020-05", label: "5月", fyLabel: "FY20 Q4", salesFactor: 1.39, dueFactor: 1.26, qtyFactor: 1.30 },
  { year: 2020, month: 6, key: "2020-06", label: "6月", fyLabel: "FY20 Q4", salesFactor: 0.96, dueFactor: 1.38, qtyFactor: 1.22 }
];

// DAX 量值邏輯：
// Sales Amount = SUM(Sales[Sales Amount])（依作用中關聯 OrderDateKey）
// Sales Amount by Due Date = CALCULATE(SUM(Sales[Sales Amount]), USERELATIONSHIP(Sales[DueDateKey], 'Date'[DateKey]))
function calculateSalesAmountByDueDate(periodObj, baseUnit, categoryMultiplier) {
  return Number((periodObj.dueFactor * baseUnit * categoryMultiplier).toFixed(2));
}

// 產品類別 × 經銷商業務類型（已排除「不適用」）
const MATRIX_BASE = [
  {
    category: "Bikes",
    categoryZh: "自行車 (Bikes)",
    children: [
      { businessType: "Warehouse", sales: 1845200.50, dueSales: 1798400.00, qty: 1420 },
      { businessType: "Specialty Bike Shop", sales: 1268450.25, dueSales: 1230100.80, qty: 980 },
      { businessType: "Value Added Reseller", sales: 642300.00, dueSales: 619500.40, qty: 510 }
    ]
  },
  {
    category: "Components",
    categoryZh: "零組件 (Components)",
    children: [
      { businessType: "Warehouse", sales: 792100.75, dueSales: 768900.20, qty: 1850 },
      { businessType: "Value Added Reseller", sales: 534820.40, dueSales: 518200.10, qty: 1290 },
      { businessType: "Specialty Bike Shop", sales: 289400.00, dueSales: 279150.50, qty: 740 }
    ]
  },
  {
    category: "Clothing",
    categoryZh: "服飾配件 (Clothing)",
    children: [
      { businessType: "Warehouse", sales: 412650.30, dueSales: 399800.00, qty: 1640 },
      { businessType: "Specialty Bike Shop", sales: 318900.60, dueSales: 308400.25, qty: 1210 },
      { businessType: "Value Added Reseller", sales: 145200.00, dueSales: 139800.00, qty: 620 }
    ]
  },
  {
    category: "Accessories",
    categoryZh: "周邊配備 (Accessories)",
    children: [
      { businessType: "Warehouse", sales: 268500.15, dueSales: 260120.90, qty: 1920 },
      { businessType: "Specialty Bike Shop", sales: 194750.80, dueSales: 188900.40, qty: 1380 },
      { businessType: "Value Added Reseller", sales: 98400.00, dueSales: 95100.00, qty: 710 }
    ]
  }
];

// 經銷商國家/地區分佈（Country-Region -> Order Quantity & 座標，baseQty 總和 = 15,940）
const COUNTRY_BASE = [
  { country: "United States", lat: 39.8283, lng: -98.5795, baseQty: 8420, salesShare: 0.56 },
  { country: "Canada", lat: 56.1304, lng: -106.3468, baseQty: 2650, salesShare: 0.16 },
  { country: "United Kingdom", lat: 53.4808, lng: -2.2426, baseQty: 1780, salesShare: 0.11 },
  { country: "Germany", lat: 51.1657, lng: 10.4515, baseQty: 1340, salesShare: 0.08 },
  { country: "France", lat: 46.2276, lng: 2.2137, baseQty: 960, salesShare: 0.05 },
  { country: "Australia", lat: -25.2744, lng: 133.7751, baseQty: 790, salesShare: 0.04 }
];

const TOTAL_BASE_COUNTRY_QTY = COUNTRY_BASE.reduce((sum, c) => sum + c.baseQty, 0);

// ==========================================
// 2. 狀態管理
// ==========================================
const state = {
  selectedPeriodKeys: new Set(),
  selectedCountry: null,
  selectedCategory: null,
  expandedCategories: new Set(["Bikes", "Components", "Clothing", "Accessories"]),
  expandedYears: new Set([2018, 2019, 2020]),
  mapStyle: "gray" // "gray" | "street"
};

let trendChartInstance = null;
let leafletMapInstance = null;
let leafletTileLayer = null;
let bubbleLayerGroup = null;
let qrInstance = null;

// ==========================================
// 3. 格式化與統一計算工具
// ==========================================
const fmtCurrency = (num) =>
  "$" + Number(num || 0).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

const fmtInt = (num) =>
  Math.round(Number(num || 0)).toLocaleString("en-US");

function getPeriodQtyRatio() {
  if (state.selectedPeriodKeys.size === 0) {
    const avgQty = PERIODS.reduce((acc, p) => acc + p.qtyFactor, 0) / PERIODS.length;
    return avgQty;
  }
  let qtySum = 0;
  state.selectedPeriodKeys.forEach((k) => {
    const p = PERIODS.find((item) => item.key === k);
    if (p) qtySum += p.qtyFactor;
  });
  return qtySum / PERIODS.length;
}

function getCountryOrderQty(countryObj) {
  if (!countryObj) return 0;
  const periodRatio = getPeriodQtyRatio();
  return Math.max(1, Math.round(countryObj.baseQty * periodRatio));
}

function getActiveScale() {
  const countryObj = state.selectedCountry
    ? COUNTRY_BASE.find((c) => c.country === state.selectedCountry)
    : null;
  const countryScale = countryObj ? countryObj.salesShare * 1.45 : 1;

  if (state.selectedPeriodKeys.size === 0) {
    const avgSales = PERIODS.reduce((acc, p) => acc + p.salesFactor, 0) / PERIODS.length;
    const avgDue = PERIODS.reduce((acc, p) => acc + p.dueFactor, 0) / PERIODS.length;
    const avgQty = PERIODS.reduce((acc, p) => acc + p.qtyFactor, 0) / PERIODS.length;
    return {
      sales: avgSales * PERIODS.length * countryScale,
      due: avgDue * PERIODS.length * countryScale,
      qty: avgQty * PERIODS.length * (countryObj ? countryObj.baseQty / TOTAL_BASE_COUNTRY_QTY : 1)
    };
  }

  let sales = 0, due = 0, qty = 0;
  state.selectedPeriodKeys.forEach((k) => {
    const p = PERIODS.find((item) => item.key === k);
    if (p) {
      sales += p.salesFactor * countryScale;
      due += p.dueFactor * countryScale;
      qty += p.qtyFactor * (countryObj ? countryObj.baseQty / TOTAL_BASE_COUNTRY_QTY : 1);
    }
  });
  return { sales, due, qty };
}

// ==========================================
// 4. 左側日期交叉分析篩選器（依西曆年度獨立分組）
// ==========================================
function renderDateSlicer() {
  const container = document.getElementById("date-slicer-container");
  container.innerHTML = "";
  const years = [2018, 2019, 2020];

  years.forEach((yr) => {
    const months = PERIODS.filter((p) => p.year === yr);
    const isExpanded = state.expandedYears.has(yr);
    const allSelected = months.every((m) => state.selectedPeriodKeys.has(m.key));

    const yearBox = document.createElement("div");
    yearBox.className = "rounded-xl border border-slate-200/80 bg-white overflow-hidden";

    const header = document.createElement("div");
    header.className = "flex items-center justify-between px-3.5 py-2.5 bg-[#FAF9F7] border-b border-slate-100";
    header.innerHTML = `
      <button type="button" class="flex items-center gap-2 font-bold text-sm text-slate-800 cursor-pointer" data-yr-toggle="${yr}">
        <span>${isExpanded ? "▾" : "▸"}</span>
        <span>${yr} 年</span>
      </button>
      <label class="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 cursor-pointer">
        <input type="checkbox" class="rounded accent-sky-600 w-4 h-4 cursor-pointer" data-yr-check="${yr}" ${allSelected ? "checked" : ""} />
        <span>全選</span>
      </label>
    `;
    yearBox.appendChild(header);

    if (isExpanded) {
      const list = document.createElement("div");
      list.className = "p-2 space-y-1";
      months.forEach((m) => {
        const checked = state.selectedPeriodKeys.has(m.key);
        const row = document.createElement("label");
        row.className = `flex items-center justify-between px-2.5 py-2 rounded-lg text-sm cursor-pointer transition ${
          checked ? "bg-sky-50 text-sky-900 font-semibold" : "hover:bg-slate-50 text-slate-700"
        }`;
        row.innerHTML = `
          <span class="flex items-center gap-2">
            <input type="checkbox" class="rounded accent-sky-600 w-4 h-4 cursor-pointer" data-period-key="${m.key}" ${checked ? "checked" : ""} />
            <span>${yr}年 ${m.label}</span>
          </span>
          <span class="text-[11px] px-1.5 py-0.5 rounded bg-slate-100 text-slate-500">${m.fyLabel}</span>
        `;
        list.appendChild(row);
      });
      yearBox.appendChild(list);
    }

    container.appendChild(yearBox);
  });

  container.querySelectorAll("[data-yr-toggle]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const yr = Number(btn.getAttribute("data-yr-toggle"));
      if (state.expandedYears.has(yr)) state.expandedYears.delete(yr);
      else state.expandedYears.add(yr);
      renderDateSlicer();
    });
  });

  container.querySelectorAll("[data-yr-check]").forEach((chk) => {
    chk.addEventListener("change", () => {
      const yr = Number(chk.getAttribute("data-yr-check"));
      const months = PERIODS.filter((p) => p.year === yr);
      months.forEach((m) => {
        if (chk.checked) state.selectedPeriodKeys.add(m.key);
        else state.selectedPeriodKeys.delete(m.key);
      });
      updateAll();
    });
  });

  container.querySelectorAll("[data-period-key]").forEach((chk) => {
    chk.addEventListener("change", () => {
      const key = chk.getAttribute("data-period-key");
      if (chk.checked) state.selectedPeriodKeys.add(key);
      else state.selectedPeriodKeys.delete(key);
      updateAll();
    });
  });
}

// ==========================================
// 5. 銷售額趨勢雙區域圖
// ==========================================
function buildFebruary2019DailySeries() {
  const days = [];
  const salesSeries = [];
  const dueSeries = [];

  for (let d = 1; d <= 28; d++) {
    const dayStr = `2月${d}日`;
    days.push(dayStr);

    if (d === 25) {
      salesSeries.push(253915.47);
      dueSeries.push(228450.80);
    } else {
      const wave = Math.sin(d * 0.58) * 34000 + Math.cos(d * 0.32) * 19000;
      const dueWave = Math.sin((d - 2) * 0.55) * 31000 + Math.cos((d - 1) * 0.3) * 17000;
      const base = 112000 + wave;
      const dueBase = 108000 + dueWave;
      salesSeries.push(Number(Math.max(46000, base).toFixed(2)));
      dueSeries.push(Number(Math.max(44000, dueBase).toFixed(2)));
    }
  }
  return { days, salesSeries, dueSeries };
}

function updateTrendChart() {
  const ctx = document.getElementById("salesTrendChart").getContext("2d");
  const titleEl = document.getElementById("trend-chart-title");
  const subtitleEl = document.getElementById("trend-chart-subtitle");
  const backBtn = document.getElementById("btn-back-to-months");

  const singleKey = state.selectedPeriodKeys.size === 1
    ? Array.from(state.selectedPeriodKeys)[0]
    : null;

  let labels = [];
  let salesData = [];
  let dueData = [];
  let pointRadii = [];
  let pointColors = [];

  if (singleKey === "2019-02") {
    const feb = buildFebruary2019DailySeries();
    labels = feb.days;
    salesData = feb.salesSeries;
    dueData = feb.dueSeries;
    pointRadii = labels.map((_, idx) => (idx === 24 ? 8 : 2.5));
    pointColors = labels.map((_, idx) => (idx === 24 ? "#e11d48" : "#0ea5e9"));

    titleEl.textContent = "📈 2019 年 2 月每日銷售額趨勢（高峰下鑽）";
    subtitleEl.innerHTML =
      "★ 最高銷售日：<strong>2019 年 2 月 25 日</strong>，銷售額為 <strong class='text-rose-600'>美金 $253,915.47 元</strong>";
    backBtn.classList.remove("hidden");
  } else {
    backBtn.classList.add("hidden");
    const activeList = state.selectedPeriodKeys.size > 0
      ? PERIODS.filter((p) => state.selectedPeriodKeys.has(p.key))
      : PERIODS;

    const catFactor = state.selectedCategory
      ? (MATRIX_BASE.find((c) => c.category === state.selectedCategory)?.children.reduce((s, x) => s + x.sales, 0) || 1) / 5328763.35 * 2.2
      : 1;

    labels = activeList.map((p) => `${p.year}/${p.month}月`);
    salesData = activeList.map((p) => Number((p.salesFactor * 485000 * catFactor).toFixed(2)));
    dueData = activeList.map((p) => calculateSalesAmountByDueDate(p, 485000, catFactor));
    pointRadii = labels.map(() => 3);
    pointColors = labels.map(() => "#0ea5e9");

    titleEl.textContent = "📈 依會計月份的銷售額趨勢";
    subtitleEl.innerHTML =
      "Y 軸同步繪製 <strong class='text-sky-600'>Sales Amount</strong>（訂單日）與 <strong class='text-rose-600'>Sales Amount by Due Date</strong>（到期日）雙區域面積曲線";
  }

  const salesAreaGrad = ctx.createLinearGradient(0, 0, 0, 300);
  salesAreaGrad.addColorStop(0, "rgba(14, 165, 233, 0.34)");
  salesAreaGrad.addColorStop(0.75, "rgba(14, 165, 233, 0.12)");
  salesAreaGrad.addColorStop(1, "rgba(14, 165, 233, 0.02)");

  const dueAreaGrad = ctx.createLinearGradient(0, 0, 0, 300);
  dueAreaGrad.addColorStop(0, "rgba(225, 29, 72, 0.28)");
  dueAreaGrad.addColorStop(0.75, "rgba(225, 29, 72, 0.10)");
  dueAreaGrad.addColorStop(1, "rgba(225, 29, 72, 0.02)");

  if (trendChartInstance) {
    trendChartInstance.destroy();
  }

  trendChartInstance = new Chart(ctx, {
    type: "line",
    data: {
      labels,
      datasets: [
        {
          label: "Sales Amount（依訂單日期）",
          data: salesData,
          fill: "origin",
          backgroundColor: salesAreaGrad,
          borderColor: "#0ea5e9",
          borderWidth: 2.6,
          tension: 0.18,
          pointRadius: pointRadii,
          pointBackgroundColor: pointColors,
          pointBorderColor: "#ffffff",
          pointBorderWidth: 1.5
        },
        {
          label: "Sales Amount by Due Date（DAX：USERELATIONSHIP 到期日）",
          data: dueData,
          fill: "origin",
          backgroundColor: dueAreaGrad,
          borderColor: "#e11d48",
          borderWidth: 2.5,
          tension: 0.18,
          pointRadius: 2.8,
          pointBackgroundColor: "#e11d48",
          pointBorderColor: "#ffffff",
          pointBorderWidth: 1
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      interaction: { mode: "index", intersect: false },
      plugins: {
        legend: {
          position: "top",
          labels: {
            color: "#334155",
            font: { weight: "600", size: 12 },
            usePointStyle: true
          }
        },
        tooltip: {
          callbacks: {
            label: (item) => `${item.dataset.label}: ${fmtCurrency(item.parsed.y)}`
          }
        }
      },
      scales: {
        x: {
          grid: { color: "rgba(148, 163, 184, 0.14)" },
          ticks: { color: "#64748b" }
        },
        y: {
          beginAtZero: true,
          grid: { color: "rgba(148, 163, 184, 0.14)" },
          ticks: {
            color: "#64748b",
            callback: (v) => "$" + Number(v).toLocaleString("en-US")
          }
        }
      }
    }
  });
}

// ==========================================
// 6. 經銷商國家訂單地圖
// ==========================================
function initMap() {
  if (!window.L || leafletMapInstance) return;

  leafletMapInstance = L.map("leaflet-map", {
    center: [24, 15],
    zoom: 2,
    minZoom: 1,
    maxZoom: 6
  });

  setMapTileStyle(state.mapStyle);
  bubbleLayerGroup = L.layerGroup().addTo(leafletMapInstance);
  updateMapBubbles();
}

function setMapTileStyle(mode) {
  state.mapStyle = mode;
  const btnGray = document.getElementById("btn-map-gray");
  const btnStreet = document.getElementById("btn-map-street");

  if (mode === "gray") {
    btnGray.className = "px-2.5 py-1.5 rounded-lg text-xs font-bold bg-slate-700 text-white shadow-sm cursor-pointer";
    btnStreet.className = "px-2.5 py-1.5 rounded-lg text-xs font-semibold text-slate-600 hover:bg-white cursor-pointer";
  } else {
    btnStreet.className = "px-2.5 py-1.5 rounded-lg text-xs font-bold bg-slate-700 text-white shadow-sm cursor-pointer";
    btnGray.className = "px-2.5 py-1.5 rounded-lg text-xs font-semibold text-slate-600 hover:bg-white cursor-pointer";
  }

  if (!leafletMapInstance) return;
  if (leafletTileLayer) {
    leafletMapInstance.removeLayer(leafletTileLayer);
  }

  const url = mode === "gray"
    ? "https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Light_Gray_Base/MapServer/tile/{z}/{y}/{x}"
    : "https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}";

  leafletTileLayer = L.tileLayer(url, {
    attribution: "Tiles &copy; Esri"
  }).addTo(leafletMapInstance);

  const tilePane = leafletMapInstance.getPane("tilePane");
  if (tilePane) {
    if (mode === "gray") tilePane.classList.add("grayscale-tiles");
    else tilePane.classList.remove("grayscale-tiles");
  }
}

function updateMapBubbles() {
  if (!bubbleLayerGroup) return;
  bubbleLayerGroup.clearLayers();

  COUNTRY_BASE.forEach((c) => {
    const qty = getCountryOrderQty(c);
    const radius = Math.min(34, Math.max(9, Math.sqrt(qty) * 0.34));
    const isSelected = state.selectedCountry === c.country;

    const circle = L.circleMarker([c.lat, c.lng], {
      radius,
      fillColor: isSelected ? "#0d9488" : "#0ea5e9",
      color: "#ffffff",
      weight: 2,
      opacity: 1,
      fillOpacity: isSelected ? 0.9 : 0.72
    });

    circle.bindTooltip(
      `<strong>${c.country}</strong><br/>Order Quantity: ${fmtInt(qty)}`,
      { direction: "top" }
    );

    circle.on("click", () => {
      state.selectedCountry = state.selectedCountry === c.country ? null : c.country;
      updateAll();
    });

    circle.addTo(bubbleLayerGroup);
  });
}

// ==========================================
// 7. 產品類別與經銷商業務矩陣
// ==========================================
function renderMatrix() {
  const tbody = document.getElementById("matrix-tbody");
  tbody.innerHTML = "";

  const scale = getActiveScale().sales / PERIODS.length;

  const computedRows = MATRIX_BASE.map((cat) => {
    const filteredChildren = cat.children
      .filter((ch) => ch.businessType !== "不適用")
      .map((ch) => ({
        ...ch,
        scaledSales: ch.sales * scale,
        scaledQty: Math.round(ch.qty * scale)
      }));

    const totalSales = filteredChildren.reduce((sum, x) => sum + x.scaledSales, 0);
    const totalQty = filteredChildren.reduce((sum, x) => sum + x.scaledQty, 0);
    return { ...cat, filteredChildren, totalSales, totalQty };
  });

  const maxSales = Math.max(...computedRows.map((r) => r.totalSales), 1);

  computedRows.forEach((cat) => {
    const isExpanded = state.expandedCategories.has(cat.category);
    const isCatSelected = state.selectedCategory === cat.category;
    const barPct = Math.min(100, Math.round((cat.totalSales / maxSales) * 100));

    const tr = document.createElement("tr");
    tr.className = `font-bold transition cursor-pointer ${
      isCatSelected ? "bg-sky-50/80" : "bg-[#FAF9F7] hover:bg-slate-100/70"
    }`;
    tr.innerHTML = `
      <td class="py-3.5 px-4 text-slate-800">
        <span class="mr-2 inline-block w-4 text-center text-slate-500" data-cat-arrow="${cat.category}">${isExpanded ? "▾" : "▸"}</span>
        <span class="underline decoration-slate-300 underline-offset-4">${cat.categoryZh}</span>
      </td>
      <td class="py-3.5 px-4 text-right text-slate-700">${fmtInt(cat.totalQty)}</td>
      <td class="py-3.5 px-4 text-right text-slate-900">${fmtCurrency(cat.totalSales)}</td>
      <td class="py-3.5 px-4">
        <div class="data-bar-track">
          <div class="data-bar-fill" style="width: ${barPct}%"></div>
        </div>
      </td>
    `;

    tr.addEventListener("click", (e) => {
      if (e.target.closest(`[data-cat-arrow="${cat.category}"]`)) {
        if (state.expandedCategories.has(cat.category)) state.expandedCategories.delete(cat.category);
        else state.expandedCategories.add(cat.category);
        renderMatrix();
        return;
      }
      state.selectedCategory = state.selectedCategory === cat.category ? null : cat.category;
      updateAll();
    });

    tbody.appendChild(tr);

    if (isExpanded) {
      cat.filteredChildren.forEach((ch) => {
        const subPct = Math.min(100, Math.round((ch.scaledSales / maxSales) * 100));
        const subTr = document.createElement("tr");
        subTr.className = "bg-white hover:bg-slate-50/80 text-slate-600";
        subTr.innerHTML = `
          <td class="py-2.5 pl-10 pr-4 text-xs sm:text-sm">
            <span class="inline-block w-1.5 h-1.5 rounded-full bg-sky-500 mr-2.5"></span>
            ${ch.businessType}
          </td>
          <td class="py-2.5 px-4 text-right text-xs sm:text-sm">${fmtInt(ch.scaledQty)}</td>
          <td class="py-2.5 px-4 text-right text-xs sm:text-sm font-semibold text-slate-700">${fmtCurrency(ch.scaledSales)}</td>
          <td class="py-2.5 px-4">
            <div class="data-bar-track h-4">
              <div class="data-bar-fill-sub" style="width: ${subPct}%"></div>
            </div>
          </td>
        `;
        tbody.appendChild(subTr);
      });
    }
  });
}

// ==========================================
// 8. 頂部 KPI、篩選狀態與頁尾摘要更新
// ==========================================
function updateSummaryAndKpi() {
  const scale = getActiveScale();
  const baseSales = 5328763.35;
  const baseDue = 5140352.45;

  const salesVal = baseSales * (scale.sales / PERIODS.length);
  const dueVal = baseDue * (scale.due / PERIODS.length);

  const totalCountryQty = state.selectedCountry
    ? getCountryOrderQty(COUNTRY_BASE.find((c) => c.country === state.selectedCountry))
    : COUNTRY_BASE.reduce((sum, c) => sum + getCountryOrderQty(c), 0);

  document.getElementById("kpi-sales-amount").textContent = fmtCurrency(salesVal);
  document.getElementById("kpi-due-amount").textContent = fmtCurrency(dueVal);
  document.getElementById("kpi-order-qty").textContent = fmtInt(totalCountryQty);

  const usObj = COUNTRY_BASE.find((c) => c.country === "United States");
  const usQty = getCountryOrderQty(usObj);
  document.getElementById("kpi-top-country").textContent = `主力市場：United States（訂單量 ${fmtInt(usQty)}）`;
  document.getElementById("exec-top-country-desc").innerHTML =
    `經銷商訂單總數量最高（目前區間為 <strong>${fmtInt(usQty)}</strong> 筆），穩居公司最成功的國家市場。`;

  const parts = [];
  if (state.selectedPeriodKeys.size > 0) parts.push(`日期 ${state.selectedPeriodKeys.size} 個月`);
  if (state.selectedCountry) parts.push(`國家：${state.selectedCountry}`);
  if (state.selectedCategory) parts.push(`類別：${state.selectedCategory}`);

  const badge = document.getElementById("active-filter-badge");
  badge.textContent = parts.length > 0 ? `已篩選：${parts.join("・")}` : "全部期間（2018–2020）";
}

function updateAll() {
  renderDateSlicer();
  updateSummaryAndKpi();
  updateTrendChart();
  updateMapBubbles();
  renderMatrix();
}

// ==========================================
// 9. 即時 QR Code 生成與更新
// ==========================================
function generateQrCode(targetUrl) {
  const box = document.getElementById("qrcode-box");
  const textEl = document.getElementById("qr-current-url-text");
  const cleanUrl = (targetUrl || window.location.href || "https://example.com").trim();

  box.innerHTML = "";
  if (window.QRCode) {
    qrInstance = new QRCode(box, {
      text: cleanUrl,
      width: 128,
      height: 128,
      colorDark: "#1e293b",
      colorLight: "#ffffff",
      correctLevel: QRCode.CorrectLevel.M
    });
  }
  textEl.textContent = `目前條碼連結：${cleanUrl}`;
}

// ==========================================
// 10. 初始化與事件監聽
// ==========================================
document.addEventListener("DOMContentLoaded", () => {
  initMap();
  updateAll();

  const initialUrl = window.location.href;
  const inputEl = document.getElementById("qr-url-input");
  inputEl.value = initialUrl;
  generateQrCode(initialUrl);

  document.getElementById("btn-update-qr").addEventListener("click", () => {
    generateQrCode(inputEl.value);
  });

  inputEl.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      generateQrCode(inputEl.value);
    }
  });

  document.getElementById("btn-map-gray").addEventListener("click", () => setMapTileStyle("gray"));
  document.getElementById("btn-map-street").addEventListener("click", () => setMapTileStyle("street"));

  document.getElementById("btn-clear-dates").addEventListener("click", () => {
    state.selectedPeriodKeys.clear();
    updateAll();
  });

  document.getElementById("btn-back-to-months").addEventListener("click", () => {
    state.selectedPeriodKeys.clear();
    updateAll();
  });

  document.getElementById("btn-reset-filters").addEventListener("click", () => {
    state.selectedPeriodKeys.clear();
    state.selectedCountry = null;
    state.selectedCategory = null;
    updateAll();
  });

  document.getElementById("btn-expand-all").addEventListener("click", () => {
    MATRIX_BASE.forEach((c) => state.expandedCategories.add(c.category));
    renderMatrix();
  });

  document.getElementById("btn-collapse-all").addEventListener("click", () => {
    state.expandedCategories.clear();
    renderMatrix();
  });

  const btnToggle = document.getElementById("btn-toggle-filter");
  const filterPanel = document.getElementById("filter-sidebar-panel");
  const toggleLabel = document.getElementById("filter-toggle-label");
  btnToggle.addEventListener("click", () => {
    const isHidden = filterPanel.classList.toggle("hidden");
    btnToggle.setAttribute("aria-expanded", String(!isHidden));
    toggleLabel.textContent = isHidden ? "展開篩選" : "收合篩選";
  });

  window.addEventListener("resize", () => {
    if (leafletMapInstance) {
      leafletMapInstance.invalidateSize();
    }
  });
});
