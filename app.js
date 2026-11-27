/**
 * Supermart Grocery Sales Dashboard - Application Logic
 * SapphireIQ Student Project • Author: Ram
 */

(function () {
  'use strict';

  // Ensure dataset is loaded
  if (!window.SUPERMART_DATA || !window.SUPERMART_DATA.orders) {
    console.error('SUPERMART_DATA is not loaded.');
    return;
  }

  const allOrders = window.SUPERMART_DATA.orders;
  const staticKPIs = window.SUPERMART_DATA.staticKPIs;

  // State Management
  const state = {
    filters: {
      year: 'all',
      region: 'all',
      category: 'all',
      city: 'all',
      discount: 'all'
    },
    filteredOrders: [...allOrders],
    timeView: 'monthly', // 'monthly', 'yearly', 'seasonal'
    subcatMetric: 'sales', // 'sales', 'profit', 'margin'
    explorer: {
      search: '',
      page: 1,
      pageSize: 25,
      sortColumn: 'sales',
      sortAsc: false
    },
    theme: localStorage.getItem('supermart_theme') || 'light',
    chartInstances: {}
  };

  // Color Palette Constants
  const colors = {
    sapphire: '#3b82f6',
    sapphireGlow: 'rgba(59, 130, 246, 0.4)',
    emerald: '#10b981',
    emeraldGlow: 'rgba(16, 185, 129, 0.4)',
    purple: '#8b5cf6',
    amber: '#f59e0b',
    rose: '#f43f5e',
    cyan: '#06b6d4',
    indigo: '#6366f1',
    palette: [
      '#3b82f6', '#10b981', '#f59e0b', '#8b5cf6',
      '#f43f5e', '#06b6d4', '#ec4899', '#14b8a6'
    ]
  };

  // Formatting Helpers
  const formatCurrency = (val) => {
    return '₹' + Number(val).toLocaleString('en-IN', {
      maximumFractionDigits: 0
    });
  };

  const formatCurrencyPrecise = (val) => {
    return '₹' + Number(val).toLocaleString('en-IN', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    });
  };

  const formatNumber = (val) => {
    return Number(val).toLocaleString('en-IN');
  };

  const formatPct = (val) => {
    return Number(val).toFixed(2) + '%';
  };

  // Initialize Application
  function init() {
    setupTheme();
    populateCityDropdown();
    setupEventListeners();
    applyFilters();
    initIcons();
  }

  function initIcons() {
    if (window.lucide && typeof window.lucide.createIcons === 'function') {
      window.lucide.createIcons();
    }
  }

  // Populate City Dropdown
  function populateCityDropdown() {
    const citySelect = document.getElementById('filter-city');
    if (!citySelect) return;

    const cities = [...new Set(allOrders.map(o => o.city))].sort();
    cities.forEach(city => {
      const opt = document.createElement('option');
      opt.value = city;
      opt.textContent = city;
      citySelect.appendChild(opt);
    });
  }

  // Theme Management
  function setupTheme() {
    document.documentElement.setAttribute('data-theme', state.theme);
    updateThemeControls();

    // Dropdown change
    const themeSelect = document.getElementById('theme-selector');
    if (themeSelect) {
      themeSelect.value = state.theme;
      themeSelect.addEventListener('change', (e) => {
        setTheme(e.target.value);
      });
    }

    // Quick toggle button
    const themeBtn = document.getElementById('btn-theme-toggle');
    if (themeBtn) {
      themeBtn.addEventListener('click', () => {
        const nextTheme = state.theme === 'light' ? 'dark' : 'light';
        setTheme(nextTheme);
      });
    }
  }

  function setTheme(themeName) {
    state.theme = themeName;
    document.documentElement.setAttribute('data-theme', state.theme);
    localStorage.setItem('supermart_theme', state.theme);
    updateThemeControls();
    reRenderAllCharts();
  }

  function updateThemeControls() {
    const themeIcon = document.getElementById('theme-icon');
    const themeText = document.getElementById('theme-text');
    const themeSelect = document.getElementById('theme-selector');

    if (themeSelect) {
      themeSelect.value = state.theme;
    }
    if (themeText) {
      themeText.textContent = state.theme === 'light' ? 'Dark Mode' : 'Light Mode';
    }
    if (themeIcon) {
      themeIcon.setAttribute('data-lucide', state.theme === 'light' ? 'moon' : 'sun-medium');
      initIcons();
    }
  }

  // Filter Application & Aggregations
  function applyFilters() {
    state.filteredOrders = allOrders.filter(order => {
      if (state.filters.year !== 'all' && order.year !== parseInt(state.filters.year)) {
        return false;
      }
      if (state.filters.region !== 'all' && order.region !== state.filters.region) {
        return false;
      }
      if (state.filters.category !== 'all' && order.category !== state.filters.category) {
        return false;
      }
      if (state.filters.city !== 'all' && order.city !== state.filters.city) {
        return false;
      }
      if (state.filters.discount !== 'all') {
        const d = order.discount;
        if (state.filters.discount === 'low' && (d < 0.10 || d > 0.15)) return false;
        if (state.filters.discount === 'medium' && (d < 0.16 || d > 0.25)) return false;
        if (state.filters.discount === 'high' && d < 0.26) return false;
      }
      return true;
    });

    // Update Counter
    const countBadge = document.getElementById('record-count-badge');
    if (countBadge) {
      countBadge.textContent = `Showing ${formatNumber(state.filteredOrders.length)} of ${formatNumber(allOrders.length)} Orders`;
    }

    updateKPIs();
    renderOverviewCharts();
    renderObjective1();
    renderObjective2();
    renderObjective3();
    renderObjective4();
    renderExplorerTable();
    initIcons();
  }

  // Update Top Ribbon KPIs
  function updateKPIs() {
    const totalSales = state.filteredOrders.reduce((sum, o) => sum + o.sales, 0);
    const totalProfit = state.filteredOrders.reduce((sum, o) => sum + o.profit, 0);
    const totalOrders = state.filteredOrders.length;
    const margin = totalSales > 0 ? (totalProfit / totalSales) * 100 : 0;
    const aov = totalOrders > 0 ? totalSales / totalOrders : 0;

    const elSales = document.getElementById('kpi-total-sales');
    const elProfit = document.getElementById('kpi-total-profit');
    const elMargin = document.getElementById('kpi-profit-margin');
    const elOrders = document.getElementById('kpi-total-orders');
    const elAOV = document.getElementById('kpi-avg-order-value');

    if (elSales) elSales.textContent = formatCurrency(totalSales);
    if (elProfit) elProfit.textContent = formatCurrency(totalProfit);
    if (elMargin) elMargin.textContent = formatPct(margin);
    if (elOrders) elOrders.textContent = formatNumber(totalOrders);
    if (elAOV) elAOV.textContent = formatCurrencyPrecise(aov);
  }

  // Get Chart Theme Options
  function getChartDefaults() {
    const isDark = state.theme === 'dark';
    const textColor = isDark ? '#94a3b8' : '#475569';
    const gridColor = isDark ? 'rgba(255, 255, 255, 0.06)' : 'rgba(0, 0, 0, 0.06)';

    return {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          labels: {
            color: textColor,
            font: { family: "'Plus Jakarta Sans', sans-serif", size: 12, weight: 600 }
          }
        },
        tooltip: {
          backgroundColor: isDark ? 'rgba(15, 23, 42, 0.95)' : 'rgba(255, 255, 255, 0.95)',
          titleColor: isDark ? '#f8fafc' : '#0f172a',
          bodyColor: isDark ? '#cbd5e1' : '#334155',
          borderColor: isDark ? 'rgba(255, 255, 255, 0.1)' : 'rgba(0, 0, 0, 0.1)',
          borderWidth: 1,
          padding: 12,
          boxPadding: 6,
          usePointStyle: true,
          callbacks: {
            label: function (ctx) {
              let label = ctx.dataset.label || '';
              if (label) label += ': ';
              if (ctx.parsed.y !== null && ctx.parsed.y !== undefined) {
                if (label.toLowerCase().includes('margin')) {
                  label += formatPct(ctx.parsed.y);
                } else {
                  label += formatCurrency(ctx.parsed.y);
                }
              } else if (ctx.parsed !== null && ctx.parsed !== undefined) {
                label += formatCurrency(ctx.parsed);
              }
              return label;
            }
          }
        }
      },
      scales: {
        x: {
          ticks: { color: textColor, font: { family: "'Plus Jakarta Sans', sans-serif", size: 11 } },
          grid: { color: gridColor }
        },
        y: {
          ticks: {
            color: textColor,
            font: { family: "'JetBrains Mono', monospace", size: 11 },
            callback: function (val) {
              if (val >= 1000000) return '₹' + (val / 1000000).toFixed(1) + 'M';
              if (val >= 1000) return '₹' + (val / 1000).toFixed(0) + 'K';
              return '₹' + val;
            }
          },
          grid: { color: gridColor }
        }
      }
    };
  }

  // =========================================================================
  // TAB 1: EXECUTIVE OVERVIEW CHARTS
  // =========================================================================
  function renderOverviewCharts() {
    // 1. Category Sales vs Profit Bar
    const catMap = {};
    state.filteredOrders.forEach(o => {
      if (!catMap[o.category]) catMap[o.category] = { sales: 0, profit: 0 };
      catMap[o.category].sales += o.sales;
      catMap[o.category].profit += o.profit;
    });

    const catLabels = Object.keys(catMap).sort((a, b) => catMap[b].sales - catMap[a].sales);
    const catSales = catLabels.map(c => catMap[c].sales);
    const catProfit = catLabels.map(c => catMap[c].profit);

    destroyChart('chart-overview-cat-bar');
    const ctxCatBar = document.getElementById('chart-overview-cat-bar');
    if (ctxCatBar) {
      const defaults = getChartDefaults();
      state.chartInstances['chart-overview-cat-bar'] = new Chart(ctxCatBar, {
        type: 'bar',
        data: {
          labels: catLabels,
          datasets: [
            {
              label: 'Gross Sales',
              data: catSales,
              backgroundColor: 'rgba(59, 130, 246, 0.85)',
              borderRadius: 6
            },
            {
              label: 'Net Profit',
              data: catProfit,
              backgroundColor: 'rgba(16, 185, 129, 0.85)',
              borderRadius: 6
            }
          ]
        },
        options: defaults
      });
    }

    // 2. Regional Donut
    const regMap = {};
    state.filteredOrders.forEach(o => {
      regMap[o.region] = (regMap[o.region] || 0) + o.sales;
    });
    const regLabels = Object.keys(regMap).sort((a, b) => regMap[b] - regMap[a]);
    const regData = regLabels.map(r => regMap[r]);

    destroyChart('chart-overview-region-donut');
    const ctxRegDonut = document.getElementById('chart-overview-region-donut');
    if (ctxRegDonut) {
      state.chartInstances['chart-overview-region-donut'] = new Chart(ctxRegDonut, {
        type: 'doughnut',
        data: {
          labels: regLabels,
          datasets: [{
            data: regData,
            backgroundColor: colors.palette.slice(0, regLabels.length),
            borderColor: state.theme === 'dark' ? '#111827' : '#ffffff',
            borderWidth: 2
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: {
              position: 'right',
              labels: {
                color: state.theme === 'dark' ? '#94a3b8' : '#475569',
                font: { family: "'Plus Jakarta Sans', sans-serif", size: 12 }
              }
            },
            tooltip: {
              callbacks: {
                label: function (ctx) {
                  const val = ctx.parsed;
                  const total = ctx.dataset.data.reduce((a, b) => a + b, 0);
                  const pct = total > 0 ? ((val / total) * 100).toFixed(1) : 0;
                  return `${ctx.label}: ${formatCurrency(val)} (${pct}%)`;
                }
              }
            }
          },
          cutout: '68%'
        }
      });
    }

    // 3. Yearly Trend Chart
    const yearMap = {};
    state.filteredOrders.forEach(o => {
      if (!yearMap[o.year]) yearMap[o.year] = { sales: 0, profit: 0 };
      yearMap[o.year].sales += o.sales;
      yearMap[o.year].profit += o.profit;
    });
    const yearLabels = Object.keys(yearMap).sort();
    const yearSales = yearLabels.map(y => yearMap[y].sales);
    const yearProfit = yearLabels.map(y => yearMap[y].profit);

    destroyChart('chart-overview-yearly');
    const ctxYearly = document.getElementById('chart-overview-yearly');
    if (ctxYearly) {
      const defaults = getChartDefaults();
      state.chartInstances['chart-overview-yearly'] = new Chart(ctxYearly, {
        type: 'line',
        data: {
          labels: yearLabels,
          datasets: [
            {
              label: 'Sales Trajectory',
              data: yearSales,
              borderColor: colors.sapphire,
              backgroundColor: 'rgba(59, 130, 246, 0.1)',
              fill: true,
              tension: 0.35,
              borderWidth: 3,
              pointRadius: 5
            },
            {
              label: 'Profit Trajectory',
              data: yearProfit,
              borderColor: colors.emerald,
              backgroundColor: 'rgba(16, 185, 129, 0.1)',
              fill: true,
              tension: 0.35,
              borderWidth: 3,
              pointRadius: 5
            }
          ]
        },
        options: defaults
      });
    }
  }

  // =========================================================================
  // TAB 2: OBJECTIVE 1 - SALES PERFORMANCE
  // =========================================================================
  function renderObjective1() {
    const totalSales = state.filteredOrders.reduce((sum, o) => sum + o.sales, 0);
    const totalProfit = state.filteredOrders.reduce((sum, o) => sum + o.profit, 0);

    // 1. Category Share Donut
    const catMap = {};
    state.filteredOrders.forEach(o => {
      if (!catMap[o.category]) {
        catMap[o.category] = { sales: 0, profit: 0, count: 0 };
      }
      catMap[o.category].sales += o.sales;
      catMap[o.category].profit += o.profit;
      catMap[o.category].count += 1;
    });

    const catLabels = Object.keys(catMap).sort((a, b) => catMap[b].sales - catMap[a].sales);
    const catSales = catLabels.map(c => catMap[c].sales);

    destroyChart('chart-obj1-cat-donut');
    const ctxCatDonut = document.getElementById('chart-obj1-cat-donut');
    if (ctxCatDonut) {
      state.chartInstances['chart-obj1-cat-donut'] = new Chart(ctxCatDonut, {
        type: 'doughnut',
        data: {
          labels: catLabels,
          datasets: [{
            data: catSales,
            backgroundColor: colors.palette,
            borderColor: state.theme === 'dark' ? '#111827' : '#ffffff',
            borderWidth: 2
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: {
              position: 'right',
              labels: {
                color: state.theme === 'dark' ? '#94a3b8' : '#475569',
                font: { family: "'Plus Jakarta Sans', sans-serif", size: 12 }
              }
            },
            tooltip: {
              callbacks: {
                label: function (ctx) {
                  const val = ctx.parsed;
                  const pct = totalSales > 0 ? ((val / totalSales) * 100).toFixed(2) : 0;
                  return `${ctx.label}: ${formatCurrency(val)} (${pct}%)`;
                }
              }
            }
          },
          cutout: '62%'
        }
      });
    }

    // Category Table
    const tbody = document.querySelector('#table-obj1-categories tbody');
    if (tbody) {
      tbody.innerHTML = '';
      catLabels.forEach(cat => {
        const item = catMap[cat];
        const share = totalSales > 0 ? (item.sales / totalSales) * 100 : 0;
        const margin = item.sales > 0 ? (item.profit / item.sales) * 100 : 0;

        const tr = document.createElement('tr');
        tr.innerHTML = `
          <td class="cell-bold">${cat}</td>
          <td class="cell-mono">${formatCurrency(item.sales)}</td>
          <td><span class="cell-badge badge-category">${share.toFixed(2)}%</span></td>
          <td class="cell-mono" style="color: var(--emerald-500);">${formatCurrency(item.profit)}</td>
          <td class="cell-mono">${margin.toFixed(2)}%</td>
          <td>${formatNumber(item.count)}</td>
        `;
        tbody.appendChild(tr);
      });
    }

    // 2. Time Series Chart (Monthly / Yearly / Seasonal)
    renderTimeSeries();

    // 3. Regional Bar Chart (Task 4)
    const regMap = {};
    state.filteredOrders.forEach(o => {
      if (!regMap[o.region]) regMap[o.region] = { sales: 0, profit: 0, count: 0 };
      regMap[o.region].sales += o.sales;
      regMap[o.region].profit += o.profit;
      regMap[o.region].count += 1;
    });

    const regLabels = Object.keys(regMap).sort((a, b) => regMap[b].sales - regMap[a].sales);
    const regSales = regLabels.map(r => regMap[r].sales);
    const regProfit = regLabels.map(r => regMap[r].profit);

    destroyChart('chart-obj1-region-bar');
    const ctxRegBar = document.getElementById('chart-obj1-region-bar');
    if (ctxRegBar) {
      const defaults = getChartDefaults();
      state.chartInstances['chart-obj1-region-bar'] = new Chart(ctxRegBar, {
        type: 'bar',
        data: {
          labels: regLabels,
          datasets: [
            {
              label: 'Regional Sales',
              data: regSales,
              backgroundColor: 'rgba(59, 130, 246, 0.85)',
              borderRadius: 6
            },
            {
              label: 'Regional Profit',
              data: regProfit,
              backgroundColor: 'rgba(16, 185, 129, 0.85)',
              borderRadius: 6
            }
          ]
        },
        options: defaults
      });
    }
  }

  // Time Series with toggle
  function renderTimeSeries() {
    destroyChart('chart-obj1-time-series');
    const ctxTime = document.getElementById('chart-obj1-time-series');
    if (!ctxTime) return;

    const defaults = getChartDefaults();
    let labels = [];
    let sales = [];
    let profit = [];

    if (state.timeView === 'monthly') {
      const monthMap = {};
      state.filteredOrders.forEach(o => {
        const ym = o.parsedDate;
        if (!monthMap[ym]) monthMap[ym] = { sales: 0, profit: 0 };
        monthMap[ym].sales += o.sales;
        monthMap[ym].profit += o.profit;
      });
      labels = Object.keys(monthMap).sort();
      sales = labels.map(ym => monthMap[ym].sales);
      profit = labels.map(ym => monthMap[ym].profit);

      state.chartInstances['chart-obj1-time-series'] = new Chart(ctxTime, {
        type: 'line',
        data: {
          labels: labels,
          datasets: [
            {
              label: 'Monthly Sales',
              data: sales,
              borderColor: colors.sapphire,
              backgroundColor: 'rgba(59, 130, 246, 0.1)',
              fill: true,
              tension: 0.3,
              borderWidth: 2,
              pointRadius: 3
            },
            {
              label: 'Monthly Profit',
              data: profit,
              borderColor: colors.emerald,
              backgroundColor: 'rgba(16, 185, 129, 0.1)',
              fill: true,
              tension: 0.3,
              borderWidth: 2,
              pointRadius: 3
            }
          ]
        },
        options: defaults
      });
    } else if (state.timeView === 'yearly') {
      const yearMap = {};
      state.filteredOrders.forEach(o => {
        if (!yearMap[o.year]) yearMap[o.year] = { sales: 0, profit: 0 };
        yearMap[o.year].sales += o.sales;
        yearMap[o.year].profit += o.profit;
      });
      labels = Object.keys(yearMap).sort();
      sales = labels.map(y => yearMap[y].sales);
      profit = labels.map(y => yearMap[y].profit);

      state.chartInstances['chart-obj1-time-series'] = new Chart(ctxTime, {
        type: 'bar',
        data: {
          labels: labels,
          datasets: [
            {
              label: 'Annual Sales',
              data: sales,
              backgroundColor: 'rgba(59, 130, 246, 0.85)',
              borderRadius: 6
            },
            {
              label: 'Annual Profit',
              data: profit,
              backgroundColor: 'rgba(16, 185, 129, 0.85)',
              borderRadius: 6
            }
          ]
        },
        options: defaults
      });
    } else if (state.timeView === 'seasonal') {
      const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
      const mSales = new Array(12).fill(0);
      const mProfit = new Array(12).fill(0);
      state.filteredOrders.forEach(o => {
        if (o.month >= 1 && o.month <= 12) {
          mSales[o.month - 1] += o.sales;
          mProfit[o.month - 1] += o.profit;
        }
      });
      labels = monthNames;
      sales = mSales;
      profit = mProfit;

      state.chartInstances['chart-obj1-time-series'] = new Chart(ctxTime, {
        type: 'bar',
        data: {
          labels: labels,
          datasets: [
            {
              label: 'Cumulative Seasonal Sales',
              data: sales,
              backgroundColor: labels.map((m, i) => (i >= 10 ? 'rgba(245, 158, 11, 0.9)' : 'rgba(59, 130, 246, 0.85)')),
              borderRadius: 6
            },
            {
              label: 'Cumulative Seasonal Profit',
              data: profit,
              backgroundColor: 'rgba(16, 185, 129, 0.85)',
              borderRadius: 6
            }
          ]
        },
        options: defaults
      });
    }
  }

  // =========================================================================
  // TAB 3: OBJECTIVE 2 - PRODUCT PERFORMANCE
  // =========================================================================
  function renderObjective2() {
    const subMap = {};
    state.filteredOrders.forEach(o => {
      const key = o.subCategory;
      if (!subMap[key]) {
        subMap[key] = {
          category: o.category,
          subCategory: o.subCategory,
          sales: 0,
          profit: 0,
          orders: 0
        };
      }
      subMap[key].sales += o.sales;
      subMap[key].profit += o.profit;
      subMap[key].orders += 1;
    });

    const subList = Object.values(subMap);
    subList.forEach(s => {
      s.margin = s.sales > 0 ? (s.profit / s.sales) * 100 : 0;
    });

    // Sort according to metric toggle
    if (state.subcatMetric === 'sales') {
      subList.sort((a, b) => b.sales - a.sales);
    } else if (state.subcatMetric === 'profit') {
      subList.sort((a, b) => b.profit - a.profit);
    } else {
      subList.sort((a, b) => b.margin - a.margin);
    }

    // Top Subcategory Horizontal Bar Chart
    destroyChart('chart-obj2-subcat-bar');
    const ctxSubBar = document.getElementById('chart-obj2-subcat-bar');
    if (ctxSubBar) {
      const topSub = subList.slice(0, 10);
      const isDark = state.theme === 'dark';
      const textColor = isDark ? '#94a3b8' : '#475569';
      const gridColor = isDark ? 'rgba(255, 255, 255, 0.06)' : 'rgba(0, 0, 0, 0.06)';

      state.chartInstances['chart-obj2-subcat-bar'] = new Chart(ctxSubBar, {
        type: 'bar',
        data: {
          labels: topSub.map(s => s.subCategory),
          datasets: [{
            label: state.subcatMetric === 'sales' ? 'Total Sales' : (state.subcatMetric === 'profit' ? 'Total Profit' : 'Profit Margin %'),
            data: topSub.map(s => (state.subcatMetric === 'sales' ? s.sales : (state.subcatMetric === 'profit' ? s.profit : s.margin))),
            backgroundColor: state.subcatMetric === 'margin' ? 'rgba(16, 185, 129, 0.85)' : 'rgba(59, 130, 246, 0.85)',
            borderRadius: 6
          }]
        },
        options: {
          indexAxis: 'y',
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: { display: false },
            tooltip: {
              callbacks: {
                label: function (ctx) {
                  if (state.subcatMetric === 'margin') return 'Margin: ' + formatPct(ctx.parsed.x);
                  return 'Amount: ' + formatCurrency(ctx.parsed.x);
                }
              }
            }
          },
          scales: {
            x: {
              ticks: {
                color: textColor,
                font: { family: "'JetBrains Mono', monospace", size: 11 },
                callback: function (val) {
                  if (state.subcatMetric === 'margin') return val + '%';
                  if (val >= 1000000) return '₹' + (val / 1000000).toFixed(1) + 'M';
                  if (val >= 1000) return '₹' + (val / 1000).toFixed(0) + 'K';
                  return '₹' + val;
                }
              },
              grid: { color: gridColor }
            },
            y: {
              ticks: { color: textColor, font: { family: "'Plus Jakarta Sans', sans-serif", size: 11 } },
              grid: { display: false }
            }
          }
        }
      });
    }

    // High Sales vs Low Profit Table (Task 2)
    const overallMargin = 25.05;
    const medianSales = subList.length > 0 ? (subList.reduce((a, b) => a + b.sales, 0) / subList.length) : 0;
    
    // Sort by Sales descending, but prioritize lower margins
    const lowMarginSub = [...subList].sort((a, b) => a.margin - b.margin);

    const tbody = document.querySelector('#table-obj2-low-profit tbody');
    if (tbody) {
      tbody.innerHTML = '';
      lowMarginSub.forEach(item => {
        const isLow = item.margin < overallMargin;
        const isHighSales = item.sales >= medianSales;
        let badgeClass = 'badge-profit-high';
        let badgeLabel = 'Healthy Margin';

        if (isLow && isHighSales) {
          badgeClass = 'badge-profit-low';
          badgeLabel = 'High Sales • Low Margin';
        } else if (isLow) {
          badgeClass = 'badge-profit-low';
          badgeLabel = 'Low Margin';
        }

        const tr = document.createElement('tr');
        tr.innerHTML = `
          <td><span class="cell-badge badge-category">${item.category}</span></td>
          <td class="cell-bold">${item.subCategory}</td>
          <td class="cell-mono">${formatCurrency(item.sales)}</td>
          <td class="cell-mono">${formatCurrency(item.profit)}</td>
          <td class="cell-mono" style="${isLow ? 'color: var(--rose-500); font-weight:700;' : 'color: var(--emerald-500);'}">${item.margin.toFixed(2)}%</td>
          <td><span class="cell-badge ${badgeClass}">${badgeLabel}</span></td>
        `;
        tbody.appendChild(tr);
      });
    }

    // Quadrant Scatter Plot (Volume vs Margin)
    destroyChart('chart-obj2-quadrant');
    const ctxQuad = document.getElementById('chart-obj2-quadrant');
    if (ctxQuad) {
      const isDark = state.theme === 'dark';
      const textColor = isDark ? '#94a3b8' : '#475569';
      const gridColor = isDark ? 'rgba(255, 255, 255, 0.08)' : 'rgba(0, 0, 0, 0.08)';

      const scatterData = subList.map(s => ({
        x: s.sales,
        y: s.margin,
        label: s.subCategory,
        category: s.category
      }));

      state.chartInstances['chart-obj2-quadrant'] = new Chart(ctxQuad, {
        type: 'scatter',
        data: {
          datasets: [{
            label: 'Sub-Categories',
            data: scatterData,
            backgroundColor: function (ctx) {
              const raw = ctx.raw;
              if (!raw) return colors.sapphire;
              if (raw.x >= medianSales && raw.y < overallMargin) return colors.rose;
              if (raw.x >= medianSales && raw.y >= overallMargin) return colors.emerald;
              return colors.sapphire;
            },
            pointRadius: 9,
            pointHoverRadius: 12
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: { display: false },
            tooltip: {
              callbacks: {
                label: function (ctx) {
                  const raw = ctx.raw;
                  return `${raw.label} (${raw.category}): Sales ${formatCurrency(raw.x)}, Margin ${raw.y.toFixed(2)}%`;
                }
              }
            }
          },
          scales: {
            x: {
              title: { display: true, text: 'Total Gross Sales (Volume)', color: textColor, font: { weight: 600 } },
              ticks: {
                color: textColor,
                callback: function (val) {
                  return '₹' + (val / 1000).toFixed(0) + 'K';
                }
              },
              grid: { color: gridColor }
            },
            y: {
              title: { display: true, text: 'Profit Margin %', color: textColor, font: { weight: 600 } },
              ticks: {
                color: textColor,
                callback: function (val) { return val + '%'; }
              },
              grid: { color: gridColor }
            }
          }
        }
      });
    }
  }

  // =========================================================================
  // TAB 4: OBJECTIVE 3 - PROFIT AND DISCOUNT
  // =========================================================================
  function renderObjective3() {
    // 1. Matrix Cross Tabulation (Category x Region)
    const matrix = {};
    const categories = ['Bakery', 'Beverages', 'Eggs, Meat & Fish', 'Food Grains', 'Fruits & Veggies', 'Oil & Masala', 'Snacks'];
    const regions = ['Central', 'East', 'South', 'West'];

    categories.forEach(cat => {
      matrix[cat] = {};
      regions.forEach(reg => {
        matrix[cat][reg] = 0;
      });
    });

    state.filteredOrders.forEach(o => {
      if (matrix[o.category] && matrix[o.category][o.region] !== undefined) {
        matrix[o.category][o.region] += o.profit;
      }
    });

    const tbody = document.querySelector('#table-obj3-matrix tbody');
    if (tbody) {
      tbody.innerHTML = '';
      categories.forEach(cat => {
        let rowTotal = 0;
        const tr = document.createElement('tr');
        let html = `<td class="cell-bold">${cat}</td>`;

        regions.forEach(reg => {
          const val = matrix[cat][reg];
          rowTotal += val;
          html += `<td class="cell-mono">${formatCurrency(val)}</td>`;
        });

        html += `<td class="cell-mono" style="font-weight:700; color: var(--emerald-500);">${formatCurrency(rowTotal)}</td>`;
        tr.innerHTML = html;
        tbody.appendChild(tr);
      });
    }

    // 2. Discount Bands Chart
    const bands = [
      { label: '10% - 15%', min: 0.10, max: 0.15, sales: 0, profit: 0, orders: 0 },
      { label: '16% - 20%', min: 0.16, max: 0.20, sales: 0, profit: 0, orders: 0 },
      { label: '21% - 25%', min: 0.21, max: 0.25, sales: 0, profit: 0, orders: 0 },
      { label: '26% - 30%', min: 0.26, max: 0.30, sales: 0, profit: 0, orders: 0 },
      { label: '31% - 35%', min: 0.31, max: 0.36, sales: 0, profit: 0, orders: 0 }
    ];

    state.filteredOrders.forEach(o => {
      const d = o.discount;
      for (const b of bands) {
        if (d >= b.min - 0.005 && d <= b.max + 0.005) {
          b.sales += o.sales;
          b.profit += o.profit;
          b.orders += 1;
          break;
        }
      }
    });

    bands.forEach(b => {
      b.margin = b.sales > 0 ? (b.profit / b.sales) * 100 : 0;
    });

    destroyChart('chart-obj3-discount-band');
    const ctxDisc = document.getElementById('chart-obj3-discount-band');
    if (ctxDisc) {
      const defaults = getChartDefaults();
      const isDark = state.theme === 'dark';
      const textColor = isDark ? '#94a3b8' : '#475569';

      state.chartInstances['chart-obj3-discount-band'] = new Chart(ctxDisc, {
        type: 'bar',
        data: {
          labels: bands.map(b => b.label),
          datasets: [
            {
              type: 'bar',
              label: 'Orders Count',
              data: bands.map(b => b.orders),
              backgroundColor: 'rgba(59, 130, 246, 0.75)',
              borderRadius: 6,
              yAxisID: 'y'
            },
            {
              type: 'line',
              label: 'Profit Margin %',
              data: bands.map(b => b.margin),
              borderColor: colors.emerald,
              backgroundColor: 'transparent',
              borderWidth: 3,
              pointRadius: 6,
              yAxisID: 'y1'
            }
          ]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: defaults.plugins,
          scales: {
            x: defaults.scales.x,
            y: {
              type: 'linear',
              position: 'left',
              title: { display: true, text: 'Order Count', color: textColor },
              ticks: { color: textColor }
            },
            y1: {
              type: 'linear',
              position: 'right',
              title: { display: true, text: 'Profit Margin %', color: textColor },
              ticks: {
                color: textColor,
                callback: function (val) { return val + '%'; }
              },
              grid: { drawOnChartArea: false },
              min: 20,
              max: 30
            }
          }
        }
      });
    }

    setupSimulator();
  }

  // Interactive Discount Simulator
  function setupSimulator() {
    const slider = document.getElementById('sim-discount-slider');
    const valText = document.getElementById('sim-discount-val');
    const marginText = document.getElementById('sim-margin-val');
    const gainText = document.getElementById('sim-profit-gain');
    const diffText = document.getElementById('sim-margin-diff');

    if (!slider) return;

    slider.addEventListener('input', (e) => {
      const cap = parseFloat(e.target.value) / 100;
      valText.textContent = e.target.value + '%';

      let totalSimSales = 0;
      let totalSimProfit = 0;

      state.filteredOrders.forEach(o => {
        totalSimSales += o.sales;
        // If discount capped, reduced discount yields higher retained revenue
        if (o.discount > cap) {
          const discountDiff = o.discount - cap;
          const adjustedProfit = o.profit + (o.sales * discountDiff * 0.45);
          totalSimProfit += adjustedProfit;
        } else {
          totalSimProfit += o.profit;
        }
      });

      const originalProfit = state.filteredOrders.reduce((sum, o) => sum + o.profit, 0);
      const simMargin = totalSimSales > 0 ? (totalSimProfit / totalSimSales) * 100 : 0;
      const profitGain = totalSimProfit - originalProfit;

      marginText.textContent = simMargin.toFixed(2) + '%';
      gainText.textContent = '+' + formatCurrency(profitGain);
      diffText.textContent = `+${(simMargin - 25.05).toFixed(2)}% margin boost`;
    });
  }

  // =========================================================================
  // TAB 5: OBJECTIVE 4 - GEOGRAPHIC PERFORMANCE
  // =========================================================================
  function renderObjective4() {
    const cityMap = {};
    state.filteredOrders.forEach(o => {
      if (!cityMap[o.city]) {
        cityMap[o.city] = { city: o.city, sales: 0, profit: 0, orders: 0, region: o.region };
      }
      cityMap[o.city].sales += o.sales;
      cityMap[o.city].profit += o.profit;
      cityMap[o.city].orders += 1;
    });

    const totalSales = state.filteredOrders.reduce((sum, o) => sum + o.sales, 0);
    const cityList = Object.values(cityMap);
    cityList.forEach(c => {
      c.margin = c.sales > 0 ? (c.profit / c.sales) * 100 : 0;
      c.share = totalSales > 0 ? (c.sales / totalSales) * 100 : 0;
      c.aov = c.orders > 0 ? c.sales / c.orders : 0;
    });

    cityList.sort((a, b) => b.sales - a.sales);

    // 1. Top 10 Cities Bar Chart
    destroyChart('chart-obj4-city-bar');
    const ctxCityBar = document.getElementById('chart-obj4-city-bar');
    if (ctxCityBar) {
      const top10 = cityList.slice(0, 10);
      const defaults = getChartDefaults();

      state.chartInstances['chart-obj4-city-bar'] = new Chart(ctxCityBar, {
        type: 'bar',
        data: {
          labels: top10.map(c => c.city),
          datasets: [
            {
              label: 'Sales (₹)',
              data: top10.map(c => c.sales),
              backgroundColor: 'rgba(59, 130, 246, 0.85)',
              borderRadius: 6
            },
            {
              label: 'Profit (₹)',
              data: top10.map(c => c.profit),
              backgroundColor: 'rgba(16, 185, 129, 0.85)',
              borderRadius: 6
            }
          ]
        },
        options: defaults
      });
    }

    // 2. High Sales vs Low Profit City Anomalies Table (Task 2)
    const medianCitySales = cityList.length > 0 ? cityList[Math.floor(cityList.length / 2)].sales : 0;
    const overallMargin = 25.05;

    // Filter cities with above-median sales but below-average margins
    const anomalyCities = cityList.filter(c => c.sales >= medianCitySales && c.margin < overallMargin);
    anomalyCities.sort((a, b) => a.margin - b.margin);

    const tbodyAnomaly = document.querySelector('#table-obj4-city-anomalies tbody');
    if (tbodyAnomaly) {
      tbodyAnomaly.innerHTML = '';
      anomalyCities.forEach(item => {
        const salesRank = cityList.findIndex(c => c.city === item.city) + 1;
        const tr = document.createElement('tr');
        tr.innerHTML = `
          <td class="cell-bold">${item.city}</td>
          <td class="cell-mono">${formatCurrency(item.sales)}</td>
          <td><span class="cell-badge badge-category">#${salesRank} in State</span></td>
          <td class="cell-mono">${formatCurrency(item.profit)}</td>
          <td class="cell-mono" style="color: var(--rose-500); font-weight:700;">${item.margin.toFixed(2)}%</td>
          <td><span class="cell-badge badge-profit-low">Margin Dilution Watchlist</span></td>
        `;
        tbodyAnomaly.appendChild(tr);
      });
    }

    // 3. Complete 24 Cities Table
    const tbodyAll = document.querySelector('#table-obj4-all-cities tbody');
    if (tbodyAll) {
      tbodyAll.innerHTML = '';
      cityList.forEach((c, idx) => {
        const isHealthy = c.margin >= overallMargin;
        const tr = document.createElement('tr');
        tr.innerHTML = `
          <td><strong>#${idx + 1}</strong></td>
          <td class="cell-bold">${c.city}</td>
          <td class="cell-mono">${formatCurrency(c.sales)}</td>
          <td><span class="cell-badge badge-category">${c.share.toFixed(2)}%</span></td>
          <td class="cell-mono" style="color: var(--emerald-500);">${formatCurrency(c.profit)}</td>
          <td class="cell-mono" style="${!isHealthy ? 'color: var(--rose-500);' : 'color: var(--emerald-500); font-weight:600;'}">${c.margin.toFixed(2)}%</td>
          <td>${formatNumber(c.orders)}</td>
          <td class="cell-mono">${formatCurrencyPrecise(c.aov)}</td>
          <td><span class="cell-badge ${isHealthy ? 'badge-profit-high' : 'badge-profit-low'}">${isHealthy ? 'Strong Margin' : 'Low Margin Alert'}</span></td>
        `;
        tbodyAll.appendChild(tr);
      });
    }
  }

  // =========================================================================
  // TAB 5: DATA EXPLORER & PAGINATION
  // =========================================================================
  function renderExplorerTable() {
    const tbody = document.getElementById('explorer-tbody');
    if (!tbody) return;

    // Filter by search term
    let list = state.filteredOrders;
    if (state.explorer.search.trim() !== '') {
      const q = state.explorer.search.toLowerCase();
      list = list.filter(o => {
        return (
          o.id.toLowerCase().includes(q) ||
          o.customer.toLowerCase().includes(q) ||
          o.category.toLowerCase().includes(q) ||
          o.subCategory.toLowerCase().includes(q) ||
          o.city.toLowerCase().includes(q)
        );
      });
    }

    // Sort
    const col = state.explorer.sortColumn;
    const asc = state.explorer.sortAsc;
    list.sort((a, b) => {
      let valA = a[col];
      let valB = b[col];
      if (typeof valA === 'string') {
        return asc ? valA.localeCompare(valB) : valB.localeCompare(valA);
      }
      return asc ? valA - valB : valB - valA;
    });

    // Pagination
    const totalRecords = list.length;
    const totalPages = Math.ceil(totalRecords / state.explorer.pageSize) || 1;
    if (state.explorer.page > totalPages) state.explorer.page = totalPages;
    if (state.explorer.page < 1) state.explorer.page = 1;

    const startIdx = (state.explorer.page - 1) * state.explorer.pageSize;
    const pageRecords = list.slice(startIdx, startIdx + state.explorer.pageSize);

    // Update Page text
    const pageInfo = document.getElementById('page-info-text');
    if (pageInfo) {
      pageInfo.textContent = `Page ${state.explorer.page} of ${totalPages} (${formatNumber(totalRecords)} orders)`;
    }

    const prevBtn = document.getElementById('btn-prev-page');
    const nextBtn = document.getElementById('btn-next-page');
    if (prevBtn) prevBtn.disabled = state.explorer.page <= 1;
    if (nextBtn) nextBtn.disabled = state.explorer.page >= totalPages;

    tbody.innerHTML = '';
    pageRecords.forEach(r => {
      const tr = document.createElement('tr');
      tr.innerHTML = `
        <td class="cell-mono cell-bold">${r.id}</td>
        <td>${r.customer}</td>
        <td><span class="cell-badge badge-category">${r.category}</span></td>
        <td>${r.subCategory}</td>
        <td>${r.city}</td>
        <td><span class="cell-badge badge-region">${r.region}</span></td>
        <td>${r.date}</td>
        <td class="cell-mono cell-bold">${formatCurrency(r.sales)}</td>
        <td class="cell-mono">${(r.discount * 100).toFixed(0)}%</td>
        <td class="cell-mono" style="color: var(--emerald-500); font-weight:600;">${formatCurrencyPrecise(r.profit)}</td>
        <td class="cell-mono" style="${r.margin < 20 ? 'color: var(--rose-500); font-weight:700;' : ''}">${r.margin.toFixed(2)}%</td>
      `;
      tbody.appendChild(tr);
    });
  }

  // Helper to destroy existing chart instances before re-rendering
  function destroyChart(id) {
    if (state.chartInstances[id]) {
      state.chartInstances[id].destroy();
      delete state.chartInstances[id];
    }
  }

  function reRenderAllCharts() {
    renderOverviewCharts();
    renderObjective1();
    renderObjective2();
    renderObjective3();
    renderObjective4();
  }

  // Event Listeners
  function setupEventListeners() {
    // 1. Filter dropdowns
    ['year', 'region', 'category', 'city', 'discount'].forEach(key => {
      const el = document.getElementById(`filter-${key}`);
      if (el) {
        el.addEventListener('change', (e) => {
          state.filters[key] = e.target.value;
          state.explorer.page = 1;
          applyFilters();
        });
      }
    });

    // 2. Reset Filters Button
    const resetBtn = document.getElementById('btn-reset-filters');
    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        ['year', 'region', 'category', 'city', 'discount'].forEach(key => {
          state.filters[key] = 'all';
          const el = document.getElementById(`filter-${key}`);
          if (el) el.value = 'all';
        });
        state.explorer.search = '';
        const searchInput = document.getElementById('table-search-input');
        if (searchInput) searchInput.value = '';
        state.explorer.page = 1;
        applyFilters();
      });
    }

    // 3. Navigation Tabs
    const tabBtns = document.querySelectorAll('.tab-btn');
    tabBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        const targetId = btn.getAttribute('data-tab');
        tabBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        document.querySelectorAll('.tab-panel').forEach(panel => {
          panel.classList.remove('active');
        });

        const targetPanel = document.getElementById(targetId);
        if (targetPanel) {
          targetPanel.classList.add('active');
          window.dispatchEvent(new Event('resize'));
        }
      });
    });

    // 4. Time series toggle buttons (Objective 1)
    const timeToggles = document.querySelectorAll('#time-granularity-toggle .btn-toggle');
    timeToggles.forEach(btn => {
      btn.addEventListener('click', () => {
        timeToggles.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        state.timeView = btn.getAttribute('data-view');
        renderTimeSeries();
      });
    });

    // 5. Subcategory Metric Toggle (Objective 2)
    const subcatToggles = document.querySelectorAll('#subcat-metric-toggle .btn-toggle');
    subcatToggles.forEach(btn => {
      btn.addEventListener('click', () => {
        subcatToggles.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        state.subcatMetric = btn.getAttribute('data-metric');
        renderObjective2();
      });
    });

    // 6. Data Explorer Search & Pagination
    const searchInput = document.getElementById('table-search-input');
    if (searchInput) {
      searchInput.addEventListener('input', (e) => {
        state.explorer.search = e.target.value;
        state.explorer.page = 1;
        renderExplorerTable();
      });
    }

    const pageSizeSelect = document.getElementById('page-size-select');
    if (pageSizeSelect) {
      pageSizeSelect.addEventListener('change', (e) => {
        state.explorer.pageSize = parseInt(e.target.value);
        state.explorer.page = 1;
        renderExplorerTable();
      });
    }

    const prevBtn = document.getElementById('btn-prev-page');
    if (prevBtn) {
      prevBtn.addEventListener('click', () => {
        if (state.explorer.page > 1) {
          state.explorer.page -= 1;
          renderExplorerTable();
        }
      });
    }

    const nextBtn = document.getElementById('btn-next-page');
    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        state.explorer.page += 1;
        renderExplorerTable();
      });
    }

    // 7. Table Sorting
    const sortHeaders = document.querySelectorAll('#table-full-explorer th[data-sort]');
    sortHeaders.forEach(th => {
      th.addEventListener('click', () => {
        const col = th.getAttribute('data-sort');
        if (state.explorer.sortColumn === col) {
          state.explorer.sortAsc = !state.explorer.sortAsc;
        } else {
          state.explorer.sortColumn = col;
          state.explorer.sortAsc = true;
        }
        renderExplorerTable();
      });
    });

    // 8. CSV Export
    const exportBtn = document.getElementById('btn-export-filtered');
    if (exportBtn) {
      exportBtn.addEventListener('click', exportFilteredCSV);
    }

    // 9. Print Report Button
    const printBtn = document.getElementById('btn-print-report');
    if (printBtn) {
      printBtn.addEventListener('click', () => {
        window.print();
      });
    }
  }

  // Export Filtered Records to CSV
  function exportFilteredCSV() {
    if (!state.filteredOrders.length) {
      alert('No records to export with current filters.');
      return;
    }

    const headers = ['Order ID', 'Customer Name', 'Category', 'Sub Category', 'City', 'Region', 'Order Date', 'Sales', 'Discount', 'Profit', 'Profit Margin %', 'State'];
    const rows = state.filteredOrders.map(o => [
      o.id,
      `"${o.customer.replace(/"/g, '""')}"`,
      `"${o.category.replace(/"/g, '""')}"`,
      `"${o.subCategory.replace(/"/g, '""')}"`,
      `"${o.city.replace(/"/g, '""')}"`,
      o.region,
      o.date,
      o.sales,
      o.discount,
      o.profit,
      o.margin,
      `"${o.state}"`
    ]);

    const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map(e => e.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `supermart_filtered_sales_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }

  // DOM Loaded Trigger
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
