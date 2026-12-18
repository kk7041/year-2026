const MONTH_LABEL = {
  "2026-01": "1 月",
  "2026-02": "2 月",
  "2026-03": "3 月",
  "2026-04": "4 月",
  "2026-05": "5 月",
  "2026-06": "6 月",
  "2026-07": "7 月",
  "2026-08": "8 月",
  "2026-09": "9 月",
  "2026-10": "10 月",
  "2026-11": "11 月",
  "2026-12": "12 月",
};

function heatLevel(count) {
  if (count <= 0) return 0;
  if (count < 8) return 1;
  if (count < 20) return 2;
  if (count < 40) return 3;
  return 4;
}

function shortRepo(name) {
  return name.replace(/^aicodewith-team\//, "").replace(/^kk7041\//, "kk7041/");
}

function renderCalendar(days) {
  const root = document.getElementById("calendar");
  const grid = document.createElement("div");
  grid.className = "calendar";
  grid.setAttribute("role", "img");
  grid.setAttribute("aria-label", "2026 年每日贡献热力图");

  const weeks = [];
  let week = new Array(7).fill(null);
  for (const day of days) {
    week[day.weekday] = day;
    if (day.weekday === 6) {
      weeks.push(week);
      week = new Array(7).fill(null);
    }
  }
  if (week.some(Boolean)) weeks.push(week);

  for (let w = 0; w < weeks.length; w += 1) {
    for (let d = 0; d < 7; d += 1) {
      const cell = document.createElement("div");
      const day = weeks[w][d];
      cell.className = "day";
      if (day) {
        cell.dataset.l = String(heatLevel(day.count));
        cell.title = `${day.date} · ${day.count}`;
      } else {
        cell.style.visibility = "hidden";
      }
      grid.appendChild(cell);
    }
  }
  root.appendChild(grid);
}

function renderMonths(months) {
  const root = document.getElementById("months");
  const max = Math.max(...months.map((m) => m.count), 1);
  const peak = Math.max(...months.map((m) => m.count));
  for (const row of months) {
    const li = document.createElement("li");
    if (row.count === peak && peak > 0) li.className = "peak";
    li.innerHTML = `<span>${MONTH_LABEL[row.month] || row.month}</span>
      <span class="bar"><span class="fill" style="width:${(row.count / max) * 100}%"></span></span>
      <span class="n">${row.count}</span>`;
    root.appendChild(li);
  }
}

function renderRepos(commits) {
  const root = document.getElementById("repos");
  const top = commits.slice(0, 12);
  const max = Math.max(...top.map((r) => r.commits), 1);
  for (const row of top) {
    const li = document.createElement("li");
    const lang = row.language ? ` · ${row.language}` : "";
    const vis = row.private ? "私有" : "公开";
    li.innerHTML = `<span class="n">${row.commits}</span>
      <span class="label">${shortRepo(row.repo)}${lang} · ${vis}</span>
      <span class="bar"><span class="fill" style="width:${(row.commits / max) * 100}%"></span></span>`;
    root.appendChild(li);
  }
}

function renderWeekdays(weekdays) {
  const root = document.getElementById("weekdays");
  const peak = Math.max(...weekdays.map((d) => d.count));
  for (const day of weekdays) {
    const li = document.createElement("li");
    if (day.count === peak) li.className = "peak";
    li.innerHTML = `<div class="d">${day.label}</div><div class="n">${day.count}</div>`;
    root.appendChild(li);
  }
}

fetch("./data.json")
  .then((r) => r.json())
  .then((data) => {
    renderCalendar(data.days);
    renderMonths(data.months);
    renderRepos(data.commitsByRepo);
    renderWeekdays(data.weekdays);
  });
