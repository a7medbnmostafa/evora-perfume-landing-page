/* Demo data and replaceable data boundary. Historical completion counts are stored per date. */
window.LifeOSData = (() => {
  const tasks = [
    { id: "t1", title: "Write project brief", date: "2026-12-19", completed: true },
    { id: "t2", title: "Read for 20 minutes", date: "2026-12-19", completed: true },
    { id: "t3", title: "Prepare weekly review", date: "2026-12-19", completed: false },
    { id: "t4", title: "Review expenses", date: "2026-12-19", completed: false },
    { id: "t5", title: "Send project update", date: "2026-12-19", completed: false },
  ];
  const habits = [
    { id: "h1", name: "Morning pages", schedule: [0, 1, 2, 3, 4, 5, 6] },
    { id: "h2", name: "Move for 30 minutes", schedule: [0, 1, 2, 3, 4, 5, 6] },
    { id: "h3", name: "Read before bed", schedule: [0, 1, 2, 3, 4, 5, 6] },
    { id: "h4", name: "Practice Spanish", schedule: [0, 2, 4, 6] },
  ];
  const goals = [
    { title: "Finish portfolio refresh", progress: 72 },
    { title: "Read 2 books", progress: 50 },
    { title: "Move 4 days a week", progress: 75 },
  ];
  const historicalActivity = {
    tasks: {
      "2026-01-05": { completed: 2, total: 3, items: [{ title: "Set annual intentions", completed: true }, { title: "Organize workspace", completed: true }, { title: "Plan the week", completed: false }] },
      "2026-01-06": { completed: 3, total: 4, items: [{ title: "Draft portfolio outline", completed: true }, { title: "Read 20 pages", completed: true }, { title: "Schedule a check-in", completed: true }, { title: "Tidy desk", completed: false }] },
      "2026-01-07": { completed: 0, total: 2, items: [{ title: "Review project notes", completed: false }, { title: "Take a walk", completed: false }] },
      "2026-01-09": { completed: 4, total: 4, items: [{ title: "Plan weekly priorities", completed: true }, { title: "Reply to messages", completed: true }, { title: "Read 20 pages", completed: true }, { title: "Prepare meals", completed: true }] },
      "2026-01-12": { completed: 1, total: 2, items: [{ title: "Update portfolio", completed: true }, { title: "Review budget", completed: false }] },
      "2026-02-02": { completed: 3, total: 3, items: [{ title: "Write weekly plan", completed: true }, { title: "Finish a chapter", completed: true }, { title: "Send project update", completed: true }] },
      "2026-02-03": { completed: 2, total: 5, items: [{ title: "Review work", completed: true }, { title: "Read 20 pages", completed: true }, { title: "Plan workouts", completed: false }, { title: "Organize notes", completed: false }, { title: "Call family", completed: false }] },
      "2026-03-06": { completed: 3, total: 3, items: [{ title: "Friday weekly review", completed: true }, { title: "Choose next week's goals", completed: true }, { title: "Clear inbox", completed: true }] },
      "2026-04-10": { completed: 2, total: 3, items: [{ title: "Weekly reflection", completed: true }, { title: "Plan the next week", completed: true }, { title: "Review savings", completed: false }] },
      "2026-05-15": { completed: 0, total: 3, items: [{ title: "Write weekly review", completed: false }, { title: "Plan priorities", completed: false }, { title: "Prepare groceries", completed: false }] },
      "2026-06-19": { completed: 4, total: 5, items: [{ title: "Review progress", completed: true }, { title: "Plan upcoming week", completed: true }, { title: "Read 20 pages", completed: true }, { title: "Go for a run", completed: true }, { title: "Sort receipts", completed: false }] },
      "2026-08-07": { completed: 3, total: 4, items: [{ title: "Friday review", completed: true }, { title: "Set weekly goals", completed: true }, { title: "Clear desk", completed: true }, { title: "Book appointment", completed: false }] },
      "2026-10-02": { completed: 2, total: 2, items: [{ title: "Review the week", completed: true }, { title: "Plan priorities", completed: true }] },
      "2026-11-13": { completed: 3, total: 4, items: [{ title: "Weekly review", completed: true }, { title: "Schedule deep work", completed: true }, { title: "Read 20 pages", completed: true }, { title: "Update budget", completed: false }] },
    },
    habits: {
      "2026-01-05": { completed: 2, total: 3, items: [{ title: "Morning pages", completed: true }, { title: "Move for 30 minutes", completed: true }, { title: "Read before bed", completed: false }] },
      "2026-01-06": { completed: 3, total: 4, items: [{ title: "Morning pages", completed: true }, { title: "Move for 30 minutes", completed: true }, { title: "Read before bed", completed: true }, { title: "Practice Spanish", completed: false }] },
      "2026-01-07": { completed: 1, total: 3, items: [{ title: "Morning pages", completed: true }, { title: "Move for 30 minutes", completed: false }, { title: "Read before bed", completed: false }] },
      "2026-01-09": { completed: 4, total: 4, items: [{ title: "Morning pages", completed: true }, { title: "Move for 30 minutes", completed: true }, { title: "Read before bed", completed: true }, { title: "Practice Spanish", completed: true }] },
      "2026-01-12": { completed: 2, total: 3, items: [{ title: "Morning pages", completed: true }, { title: "Move for 30 minutes", completed: false }, { title: "Read before bed", completed: true }] },
      "2026-02-02": { completed: 3, total: 3, items: [{ title: "Morning pages", completed: true }, { title: "Move for 30 minutes", completed: true }, { title: "Read before bed", completed: true }] },
      "2026-02-03": { completed: 1, total: 4, items: [{ title: "Morning pages", completed: true }, { title: "Move for 30 minutes", completed: false }, { title: "Read before bed", completed: false }, { title: "Practice Spanish", completed: false }] },
      "2026-03-06": { completed: 4, total: 4, items: [{ title: "Morning pages", completed: true }, { title: "Move for 30 minutes", completed: true }, { title: "Read before bed", completed: true }, { title: "Practice Spanish", completed: true }] },
      "2026-04-10": { completed: 2, total: 3, items: [{ title: "Morning pages", completed: true }, { title: "Move for 30 minutes", completed: false }, { title: "Read before bed", completed: true }] },
      "2026-05-15": { completed: 0, total: 4, items: [{ title: "Morning pages", completed: false }, { title: "Move for 30 minutes", completed: false }, { title: "Read before bed", completed: false }, { title: "Practice Spanish", completed: false }] },
      "2026-06-19": { completed: 3, total: 4, items: [{ title: "Morning pages", completed: true }, { title: "Move for 30 minutes", completed: true }, { title: "Read before bed", completed: true }, { title: "Practice Spanish", completed: false }] },
      "2026-08-07": { completed: 3, total: 4, items: [{ title: "Morning pages", completed: true }, { title: "Move for 30 minutes", completed: true }, { title: "Read before bed", completed: true }, { title: "Practice Spanish", completed: false }] },
      "2026-10-02": { completed: 3, total: 4, items: [{ title: "Morning pages", completed: true }, { title: "Move for 30 minutes", completed: true }, { title: "Read before bed", completed: false }, { title: "Practice Spanish", completed: true }] },
      "2026-11-13": { completed: 2, total: 4, items: [{ title: "Morning pages", completed: true }, { title: "Move for 30 minutes", completed: false }, { title: "Read before bed", completed: true }, { title: "Practice Spanish", completed: false }] },
    }
  };
  return {
    tasks, habits, goals, historicalActivity,
    finance: { income: 5200, expenses: 3180, currency: "USD" },
    getCurrentDay(kind) {
      const now = new Date();
      const today = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
      if (kind === "tasks") {
        const items = tasks.filter((task) => task.date === today);
        return { items: items.map((item) => ({ title: item.title, completed: item.completed })), total: items.length, completed: items.filter((item) => item.completed).length };
      }
      const weekday = new Date(`${today}T12:00:00`).getDay();
      const due = habits.filter((habit) => habit.schedule.includes(weekday));
      const items = due.map((habit, index) => ({ title: habit.name, completed: index < 2 }));
      return { items, total: due.length, completed: items.filter((item) => item.completed).length };
    },
    getActivity(kind, date) {
      const saved = historicalActivity[kind][date];
      if (saved) return saved;
      const today = new Date().toISOString().slice(0, 10);
      if (date === today) return this.getCurrentDay(kind);
      return { total: 0, completed: 0, items: [] };
    }
  };
})();
