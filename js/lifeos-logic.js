window.LifeOSLogic = (() => {
  const percent = (completed, total) => total === 0 ? null : Math.round((completed / total) * 100);
  const level = (entry) => {
    if (!entry || entry.total === 0) return "no-data";
    const ratio = entry.completed / entry.total;
    if (ratio === 0) return "level-0";
    if (ratio < 0.5) return "level-1";
    if (ratio < 0.8) return "level-2";
    if (ratio < 1) return "level-3";
    return "level-4";
  };
  const dateKey = (date) => `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
  const dayName = (key, locale = "en-US") => new Intl.DateTimeFormat(locale, { weekday: "long", month: "long", day: "numeric", year: "numeric" }).format(new Date(`${key}T12:00:00`));
  const yearDates = (year) => {
    const first = new Date(year, 0, 1, 12);
    const last = new Date(year, 11, 31, 12);
    const start = new Date(first);
    start.setDate(first.getDate() - ((first.getDay() + 6) % 7));
    const dates = [];
    for (const cursor = new Date(start); cursor <= last || cursor.getDay() !== 1; cursor.setDate(cursor.getDate() + 1)) {
      dates.push(new Date(cursor));
      if (dates.length > 385) break;
    }
    return dates;
  };
  const yearSummary = (kind, year, data) => {
    const prefix = `${year}-`;
    const summary = Object.entries(data.historicalActivity[kind]).reduce((sum, [date, entry]) => {
      if (!date.startsWith(prefix)) return sum;
      return { completed: sum.completed + entry.completed, total: sum.total + entry.total, activeDays: sum.activeDays + (entry.total > 0 ? 1 : 0) };
    }, { completed: 0, total: 0, activeDays: 0 });
    const now = new Date();
    const today = dateKey(now);
    if (now.getFullYear() === year && !data.historicalActivity[kind][today]) {
      const current = data.getCurrentDay(kind);
      summary.completed += current.completed;
      summary.total += current.total;
      summary.activeDays += current.total > 0 ? 1 : 0;
    }
    return summary;
  };
  return { percent, level, dateKey, dayName, yearDates, yearSummary };
})();
