document.addEventListener("DOMContentLoaded", () => {
  const data = window.LifeOSData;
  const logic = window.LifeOSLogic;
  const today = new Date();
  const todayKey = logic.dateKey(today);
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
  const formatMoney = (value) => new Intl.NumberFormat("en-US", { style: "currency", currency: data.finance.currency, maximumFractionDigits: 0 }).format(value);
  const formatDate = (date, options = { weekday: "long", month: "long", day: "numeric" }) => new Intl.DateTimeFormat("en-US", options).format(date);
  const toast = (message) => {
    const node = $("#toast"); node.textContent = message; node.classList.add("visible");
    window.clearTimeout(toast.timer); toast.timer = window.setTimeout(() => node.classList.remove("visible"), 2300);
  };
  const setToday = () => {
    const hours = today.getHours();
    const greeting = hours < 12 ? "Good morning" : hours < 18 ? "Good afternoon" : "Good evening";
    $("#greeting").innerHTML = `${greeting}, Alex<span class="period">.</span>`;
    $("#date-line").textContent = formatDate(today).toUpperCase();
    $("#header-date").textContent = formatDate(today, { month: "short", day: "numeric", year: "numeric" });
  };
  const renderOverview = () => {
    const taskDay = data.getCurrentDay("tasks");
    const habitDay = data.getCurrentDay("habits");
    const total = taskDay.total + habitDay.total;
    const complete = taskDay.completed + habitDay.completed;
    const progress = total ? Math.round(complete / total * 100) : 0;
    $("#daily-percent").textContent = `${progress}%`;
    $("#daily-count").textContent = `${complete} of ${total} activities`;
    $("#daily-ring").style.setProperty("--progress", `${progress * 3.6}deg`);
    $("#task-count").textContent = taskDay.total;
    $("#habit-count").textContent = `${habitDay.completed}/${habitDay.total}`;
    const taskPreview = $("#task-preview");
    taskPreview.innerHTML = taskDay.items.slice(0, 3).map((item) => `<div class="mini-item"><span class="check-mark ${item.completed ? "done" : ""}">${item.completed ? "✓" : ""}</span><span>${escapeHtml(item.title)}</span></div>`).join("") || '<div class="mini-item">No tasks scheduled today</div>';
    const habitPreview = $("#habit-preview");
    habitPreview.innerHTML = habitDay.items.slice(0, 3).map((item) => `<div class="mini-item"><span class="habit-mark ${item.completed ? "done" : ""}">${item.completed ? "✓" : ""}</span><span>${escapeHtml(item.title)}</span></div>`).join("") || '<div class="mini-item">No habits due today</div>';
    $("#goal-count").textContent = data.goals.length;
    $("#goal-preview").innerHTML = data.goals.map((goal) => `<div class="goal-row"><div class="goal-meta"><span>${escapeHtml(goal.title)}</span><span>${goal.progress}%</span></div><div class="goal-track"><div class="goal-fill" style="width:${goal.progress}%"></div></div></div>`).join("");
    $("#income-value").textContent = formatMoney(data.finance.income);
    $("#expense-value").textContent = formatMoney(data.finance.expenses);
    $("#net-flow").textContent = formatMoney(data.finance.income - data.finance.expenses);
    const max = Math.max(data.finance.income, data.finance.expenses);
    $("#income-bar").style.width = `${data.finance.income / max * 100}%`;
    $("#expense-bar").style.width = `${data.finance.expenses / max * 100}%`;
    const next = taskDay.items.find((item) => !item.completed);
    $("#focus-title").textContent = next ? next.title : "Take a moment to reset";
    $("#focus-description").textContent = next ? "One clear next step is enough to get moving." : "You have no unfinished tasks scheduled for today.";
    $("#focus-action").dataset.taskTitle = next ? next.title : "";
    if (!next) $("#focus-action").textContent = "You're all caught up";
  };
  function escapeHtml(value) { return String(value).replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char]); }
  const renderLegend = (kind) => { $(`[data-legend="${kind}"]`).innerHTML = [0, 1, 2, 3, 4].map((i) => `<i class="legend-cell level-${i}"></i>`).join(""); };
  const fillYears = (select, year) => {
    const years = [year - 2, year - 1, year, year + 1];
    select.innerHTML = years.map((value) => `<option value="${value}" ${value === year ? "selected" : ""}>${value}</option>`).join("");
  };
  const renderGraph = (kind, year) => {
    const heatmap = $(`[data-heatmap="${kind}"]`);
    const months = $(`[data-months="${kind}"]`);
    const dates = logic.yearDates(year);
    const entries = dates.map((date) => ({ date, key: logic.dateKey(date), entry: data.getActivity(kind, logic.dateKey(date)) }));
    heatmap.innerHTML = entries.map(({ date, key, entry }) => {
      const outsideYear = date.getFullYear() !== year;
      const pct = logic.percent(entry.completed, entry.total);
      const level = logic.level(entry);
      const summary = entry.total === 0 ? "No scheduled activity" : `${entry.completed} of ${entry.total} ${kind === "tasks" ? "tasks" : "habits"} · ${pct}%`;
      const label = `${logic.dayName(key)}: ${summary}`;
      return `<button class="day-cell ${level} ${outsideYear ? "outside-year" : ""}" data-date="${key}" data-kind="${kind}" role="gridcell" aria-label="${escapeHtml(label)}" title="${escapeHtml(label)}" tabindex="${outsideYear ? "-1" : "0"}" ${outsideYear ? "aria-hidden=true" : ""}></button>`;
    }).join("");
    const monthLabels = [];
    let lastMonth = -1;
    entries.forEach(({ date }, index) => {
      if (date.getMonth() !== lastMonth && date.getFullYear() === year) {
        monthLabels.push(`<span class="month-label" style="grid-column:${Math.floor(index / 7) + 1}/span 5">${new Intl.DateTimeFormat("en-US", { month: "short" }).format(date)}</span>`);
        lastMonth = date.getMonth();
      }
    });
    months.innerHTML = monthLabels.join("");
    const summary = logic.yearSummary(kind, year, data);
    const rate = logic.percent(summary.completed, summary.total);
    $(`#${kind}-summary`).textContent = summary.total ? `${summary.completed} of ${summary.total} completed · ${rate}% for ${year}` : `No activity records for ${year}`;
    $(`#${kind}-year`).value = String(year);
  };
  const initializeGraph = (kind) => {
    const select = $(`#${kind}-year`);
    const year = today.getFullYear();
    fillYears(select, year); renderLegend(kind); renderGraph(kind, year);
    select.addEventListener("change", () => renderGraph(kind, Number(select.value)));
    $$(`.year-step[data-graph="${kind}"]`).forEach((button) => button.addEventListener("click", () => {
      const nextYear = Math.min(year + 1, Math.max(year - 2, Number(select.value) + Number(button.dataset.shift)));
      fillYears(select, year); select.value = String(nextYear); renderGraph(kind, nextYear);
    }));
  };
  const tooltip = $("#day-tooltip");
  const showTooltip = (cell, event) => {
    const entry = data.getActivity(cell.dataset.kind, cell.dataset.date);
    const percentage = logic.percent(entry.completed, entry.total);
    tooltip.textContent = `${logic.dayName(cell.dataset.date)} · ${entry.total ? `${entry.completed}/${entry.total} completed (${percentage}%)` : "No scheduled activity"}`;
    tooltip.hidden = false;
    const x = event?.clientX ?? cell.getBoundingClientRect().left;
    const y = event?.clientY ?? cell.getBoundingClientRect().top;
    tooltip.style.left = `${Math.min(window.innerWidth - 240, Math.max(8, x + 12))}px`;
    tooltip.style.top = `${Math.max(8, y - 44)}px`;
  };
  const openDay = (kind, key) => {
    const entry = data.getActivity(kind, key);
    const percent = logic.percent(entry.completed, entry.total);
    const dialog = $("#day-dialog");
    $("#dialog-kicker").textContent = kind === "tasks" ? "TASKS CONTRIBUTION" : "HABITS CONTRIBUTION";
    $("#dialog-title").textContent = logic.dayName(key);
    const incomplete = entry.total - entry.completed;
    const content = $("#dialog-content");
    content.innerHTML = `<div class="dialog-stat-grid"><div class="dialog-stat"><span>${kind === "tasks" ? "Scheduled" : "Due"}</span><strong>${entry.total}</strong></div><div class="dialog-stat"><span>Completed</span><strong>${entry.completed}</strong></div><div class="dialog-stat"><span>Incomplete</span><strong>${incomplete}</strong></div></div><div class="dialog-stat" style="margin-bottom:15px"><span>Completion</span><strong>${percent === null ? "—" : `${percent}%`}</strong></div><div class="day-items">${entry.items.length ? entry.items.map((item) => `<div class="day-item"><span class="${kind === "tasks" ? "check-mark" : "habit-mark"} ${item.completed ? "done" : ""}">${item.completed ? "✓" : ""}</span><span>${escapeHtml(item.title)}</span><span class="day-item-status">${item.completed ? "Completed" : "Incomplete"}</span></div>`).join("") : '<div class="day-empty">Nothing scheduled on this day. This is not counted as a missed day.</div>'}</div>`;
    dialog.showModal();
  };
  ["tasks", "habits"].forEach((kind) => {
    initializeGraph(kind);
    const heatmap = $(`[data-heatmap="${kind}"]`);
    heatmap.addEventListener("pointerover", (event) => { const cell = event.target.closest(".day-cell"); if (cell && !cell.classList.contains("outside-year")) showTooltip(cell, event); });
    heatmap.addEventListener("pointermove", (event) => { if (event.target.closest(".day-cell")) showTooltip(event.target.closest(".day-cell"), event); });
    heatmap.addEventListener("pointerleave", () => { tooltip.hidden = true; });
    heatmap.addEventListener("focusin", (event) => { const cell = event.target.closest(".day-cell"); if (cell && !cell.classList.contains("outside-year")) showTooltip(cell); });
    heatmap.addEventListener("focusout", () => { tooltip.hidden = true; });
    heatmap.addEventListener("click", (event) => { const cell = event.target.closest(".day-cell"); if (cell && !cell.classList.contains("outside-year")) openDay(kind, cell.dataset.date); });
  });
  $(".dialog-close").addEventListener("click", () => $("#day-dialog").close());
  $("#day-dialog").addEventListener("click", (event) => { if (event.target === event.currentTarget) event.currentTarget.close(); });

  const themeButton = $("#theme-toggle");
  const applyTheme = (theme) => {
    document.documentElement.classList.toggle("theme-dark", theme === "dark");
    document.documentElement.classList.toggle("theme-light", theme !== "dark");
    $("#theme-icon").textContent = theme === "dark" ? "☼" : "◐";
    document.querySelector('meta[name="theme-color"]').content = theme === "dark" ? "#111113" : "#f4f4f5";
    themeButton.setAttribute("aria-label", theme === "dark" ? "Switch to light theme" : "Switch to dark theme");
    try { localStorage.setItem("lifeos-theme", theme); } catch { /* Preference storage can be unavailable in private browsing. */ }
  };
  let savedTheme = "light";
  try { savedTheme = localStorage.getItem("lifeos-theme") || "light"; } catch { /* Keep the safe light default. */ }
  applyTheme(savedTheme);
  themeButton.addEventListener("click", () => applyTheme(document.documentElement.classList.contains("theme-dark") ? "light" : "dark"));
  const sidebar = $("#sidebar");
  const menuButton = $("#mobile-menu");
  menuButton.addEventListener("click", () => {
    const open = sidebar.classList.toggle("open"); menuButton.setAttribute("aria-expanded", String(open));
    menuButton.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
  });
  $$(".coming").forEach((link) => link.addEventListener("click", (event) => { event.preventDefault(); toast(`${link.querySelector("span:nth-child(2)").textContent} is coming soon.`); sidebar.classList.remove("open"); menuButton.setAttribute("aria-expanded", "false"); }));
  $("#review-button").addEventListener("click", () => toast("Day planning is coming soon. Your task list is ready above."));
  $("#focus-action").addEventListener("click", () => { const title = $("#focus-action").dataset.taskTitle; if (title) toast(`“${title}” is part of the demo task list.`); });
  document.addEventListener("keydown", (event) => { if (event.key === "Escape") { sidebar.classList.remove("open"); menuButton.setAttribute("aria-expanded", "false"); } });
  setToday(); renderOverview();
});
