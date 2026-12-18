const CONTENT = "content";
const NAV_STATE_KEY = "wiki-nav-open";

const navEl = document.getElementById("wiki-nav");
const articleEl = document.getElementById("wiki-article");
const titleEl = document.getElementById("wiki-page-title");
const crumbEl = document.getElementById("wiki-crumb");
const pagerEl = document.getElementById("wiki-pager");
const statusEl = document.getElementById("wiki-status");
const searchEl = document.getElementById("wiki-search");
const navToggle = document.getElementById("nav-toggle");
const backdropEl = document.getElementById("wiki-backdrop");

let pages = [];
let lastSlug = "";
let searchQuery = "";

function parseHash() {
  const raw = decodeURIComponent((location.hash || "").replace(/^#\/?/, ""));
  const slug = raw.split("/").filter(Boolean)[0] || "";
  return slug.replace(/\.md$/, "");
}

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function loadNavState() {
  try {
    const raw = sessionStorage.getItem(NAV_STATE_KEY);
    const parsed = raw ? JSON.parse(raw) : {};
    return parsed && typeof parsed === "object" ? parsed : {};
  } catch {
    return {};
  }
}

function saveNavState(state) {
  try {
    sessionStorage.setItem(NAV_STATE_KEY, JSON.stringify(state));
  } catch {
    /* private mode / quota */
  }
}

function groupPages() {
  const groups = [];
  let current = null;
  for (const page of pages) {
    const key = page.section || "";
    if (!current || current.key !== key) {
      current = { key, section: key, pages: [] };
      groups.push(current);
    }
    current.pages.push(page);
  }
  return groups;
}

function highlightTitle(title, query) {
  if (!query) return escapeHtml(title);
  const lower = title.toLowerCase();
  const needle = query.toLowerCase();
  const index = lower.indexOf(needle);
  if (index < 0) return escapeHtml(title);
  return (
    escapeHtml(title.slice(0, index)) +
    `<mark>${escapeHtml(title.slice(index, index + query.length))}</mark>` +
    escapeHtml(title.slice(index + query.length))
  );
}

function isGroupOpen(section, activeSection, query) {
  if (query || section === activeSection) return true;
  const state = loadNavState();
  if (Object.prototype.hasOwnProperty.call(state, section)) return !!state[section];
  return false;
}

function renderNav(active) {
  const query = searchQuery.trim();
  const activePage = pages.find((item) => item.slug === active);
  const activeSection = activePage ? activePage.section : "";
  const groups = groupPages()
    .map((group) => {
      const matched = query
        ? group.pages.filter((page) => page.title.toLowerCase().includes(query.toLowerCase()))
        : group.pages;
      return { ...group, pages: matched };
    })
    .filter((group) => group.pages.length > 0);

  if (!groups.length) {
    navEl.innerHTML = `<p class="wiki-nav-empty">没有匹配的目录</p>`;
    return;
  }

  navEl.innerHTML = groups
    .map((group) => {
      const open = isGroupOpen(group.section, activeSection, query);
      const items = group.pages
        .map((page) => {
          const cls = page.slug === active ? " is-active" : "";
          const current = page.slug === active ? ' aria-current="page"' : "";
          return `<a class="wiki-link${cls}" href="#/${page.slug}"${current}>${highlightTitle(page.title, query)}</a>`;
        })
        .join("");
      return `<div class="wiki-group${open ? "" : " is-collapsed"}">
        <button type="button" class="wiki-group-title" data-group="${escapeHtml(group.section)}" aria-expanded="${open ? "true" : "false"}">
          <span>${escapeHtml(group.section)}</span>
          <span class="wiki-group-count">${group.pages.length}</span>
        </button>
        <div class="wiki-group-pages">${items}</div>
      </div>`;
    })
    .join("");
}

function renderPager(page) {
  const index = pages.findIndex((item) => item.slug === page.slug);
  const prev = index > 0 ? pages[index - 1] : null;
  const next = index >= 0 && index < pages.length - 1 ? pages[index + 1] : null;
  pagerEl.innerHTML = `
    ${prev ? `<a class="wiki-page-nav" href="#/${prev.slug}"><span>上一篇</span><strong>${escapeHtml(prev.title)}</strong></a>` : "<span></span>"}
    ${next ? `<a class="wiki-page-nav wiki-page-nav--next" href="#/${next.slug}"><span>下一篇</span><strong>${escapeHtml(next.title)}</strong></a>` : "<span></span>"}
  `;
}

function enhanceArticle() {
  const first = articleEl.querySelector("p");
  if (first) first.classList.add("wiki-lead");
  articleEl.querySelectorAll("table").forEach((table) => {
    if (table.parentElement && table.parentElement.classList.contains("table-wrap")) return;
    const wrap = document.createElement("div");
    wrap.className = "table-wrap";
    table.replaceWith(wrap);
    wrap.appendChild(table);
  });
  articleEl.querySelectorAll("h3").forEach((heading) => {
    const text = heading.textContent || "";
    if (/^[A-Za-z0-9_./-]+$/.test(text.trim()) || text.includes("`") || text.includes("/")) {
      heading.classList.add("wiki-module");
    }
  });
  articleEl.querySelectorAll("img").forEach((img) => {
    const src = img.getAttribute("src") || "";
    if (src && !/^(https?:|data:|\/|\.\/)/i.test(src)) {
      img.setAttribute("src", `./${src}`);
    }
    img.setAttribute("loading", "lazy");
    img.setAttribute("decoding", "async");
    if (img.closest("figure")) return;
    const figure = document.createElement("figure");
    figure.className = "wiki-figure";
    const caption = document.createElement("figcaption");
    caption.textContent = img.getAttribute("alt") || "";
    img.replaceWith(figure);
    figure.appendChild(img);
    if (caption.textContent) figure.appendChild(caption);
  });
}

function closeNav() {
  navEl.classList.remove("is-open");
  backdropEl.classList.remove("is-visible");
  backdropEl.hidden = true;
  if (navToggle) navToggle.setAttribute("aria-expanded", "false");
  document.body.style.overflow = "";
}

function openNav() {
  navEl.classList.add("is-open");
  backdropEl.hidden = false;
  backdropEl.classList.add("is-visible");
  if (navToggle) navToggle.setAttribute("aria-expanded", "true");
  if (window.matchMedia("(max-width: 860px)").matches) {
    document.body.style.overflow = "hidden";
  }
}

function isTypingTarget(el) {
  if (!el) return false;
  const tag = el.tagName;
  return tag === "INPUT" || tag === "TEXTAREA" || el.isContentEditable;
}

async function loadPage() {
  const slug = parseHash();
  const page = pages.find((item) => item.slug === slug) || pages[0];
  if (!page) {
    articleEl.innerHTML = "<p>没有可显示的文档。</p>";
    return;
  }
  if (page.slug !== slug) {
    history.replaceState(null, "", `#/${page.slug}`);
  }
  lastSlug = page.slug;
  document.title = `${page.title} · ${page.section} · TBug 2026`;
  titleEl.textContent = page.title;
  crumbEl.textContent = page.section;
  renderNav(page.slug);
  renderPager(page);
  statusEl.textContent = "加载中…";
  const response = await fetch(`${CONTENT}/${page.file}`);
  if (!response.ok) {
    statusEl.textContent = "加载失败";
    articleEl.innerHTML = `<p>无法读取 <code>${escapeHtml(page.file)}</code>。</p>`;
    return;
  }
  const markdown = await response.text();
  const parse = window.marked && (window.marked.parse || window.marked);
  articleEl.innerHTML = parse(markdown);
  enhanceArticle();
  statusEl.textContent = "";
  hydrateCharts();
  window.scrollTo(0, 0);
}

let yearData = null;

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

async function getYearData() {
  if (yearData) return yearData;
  const response = await fetch("./data.json");
  if (!response.ok) return null;
  yearData = await response.json();
  return yearData;
}

function renderCalendar(days) {
  const root = document.getElementById("calendar");
  if (!root) return;
  root.innerHTML = "";
  const board = document.createElement("div");
  board.className = "cal-board";
  const dows = document.createElement("div");
  dows.className = "cal-dows";
  dows.setAttribute("aria-hidden", "true");
  for (const label of ["日", "一", "二", "三", "四", "五", "六"]) {
    const span = document.createElement("span");
    span.textContent = label;
    dows.appendChild(span);
  }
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
  board.appendChild(dows);
  board.appendChild(grid);
  const legend = document.createElement("div");
  legend.className = "cal-legend";
  legend.innerHTML = `<span>少</span>
    <span class="day" data-l="0"></span>
    <span class="day" data-l="1"></span>
    <span class="day" data-l="2"></span>
    <span class="day" data-l="3"></span>
    <span class="day" data-l="4"></span>
    <span>多</span>`;
  root.appendChild(board);
  root.appendChild(legend);
}

function renderMonths(months) {
  const root = document.getElementById("months");
  if (!root) return;
  root.innerHTML = "";
  const labels = {
    "2026-01": "1 月", "2026-02": "2 月", "2026-03": "3 月", "2026-04": "4 月",
    "2026-05": "5 月", "2026-06": "6 月", "2026-07": "7 月", "2026-08": "8 月",
    "2026-09": "9 月", "2026-10": "10 月", "2026-11": "11 月", "2026-12": "12 月",
  };
  const max = Math.max(...months.map((m) => m.count), 1);
  const peak = Math.max(...months.map((m) => m.count));
  for (const row of months) {
    const li = document.createElement("li");
    if (row.count === peak && peak > 0) li.className = "peak";
    li.innerHTML = `<span>${labels[row.month] || row.month}</span>
      <span class="bar"><span class="fill" style="width:${(row.count / max) * 100}%"></span></span>
      <span class="n">${row.count}</span>`;
    root.appendChild(li);
  }
}

function renderWeekdays(weekdays) {
  const root = document.getElementById("weekdays");
  if (!root) return;
  root.innerHTML = "";
  const peak = Math.max(...weekdays.map((d) => d.count));
  const max = Math.max(peak, 1);
  for (const day of weekdays) {
    const li = document.createElement("li");
    if (day.count === peak) li.className = "peak";
    li.innerHTML = `<div class="d">${day.label}</div><div class="n">${day.count}</div>
      <span class="wbar" aria-hidden="true"><span class="fill" style="width:${(day.count / max) * 100}%"></span></span>`;
    root.appendChild(li);
  }
}

function renderRepos(commits) {
  const root = document.getElementById("repos");
  if (!root) return;
  root.innerHTML = "";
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

async function hydrateCharts() {
  if (!document.getElementById("calendar") && !document.getElementById("repos")) return;
  const data = await getYearData();
  if (!data) return;
  renderCalendar(data.days);
  renderMonths(data.months);
  renderWeekdays(data.weekdays);
  renderRepos(data.commitsByRepo);
}

function bindShell() {
  navEl.addEventListener("click", (event) => {
    const toggle = event.target.closest("[data-group]");
    if (toggle && toggle.tagName === "BUTTON") {
      event.preventDefault();
      const section = toggle.dataset.group;
      const group = toggle.closest(".wiki-group");
      if (!group) return;
      const willOpen = group.classList.contains("is-collapsed");
      const state = loadNavState();
      state[section] = willOpen;
      saveNavState(state);
      group.classList.toggle("is-collapsed", !willOpen);
      toggle.setAttribute("aria-expanded", willOpen ? "true" : "false");
      return;
    }
    if (event.target.closest(".wiki-link") && window.matchMedia("(max-width: 860px)").matches) {
      closeNav();
    }
  });

  if (navToggle) {
    navToggle.addEventListener("click", () => {
      if (navEl.classList.contains("is-open")) closeNav();
      else openNav();
    });
  }
  backdropEl.addEventListener("click", closeNav);

  if (searchEl) {
    searchEl.addEventListener("input", () => {
      searchQuery = searchEl.value;
      renderNav(lastSlug || parseHash());
    });
    searchEl.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        if (searchEl.value) {
          searchEl.value = "";
          searchQuery = "";
          renderNav(lastSlug || parseHash());
        } else {
          searchEl.blur();
        }
      }
    });
  }

  window.addEventListener("keydown", (event) => {
    if (event.key === "/" && !event.metaKey && !event.ctrlKey && !event.altKey && !isTypingTarget(event.target)) {
      event.preventDefault();
      if (searchEl) searchEl.focus();
      return;
    }
    if (event.key === "Escape" && navEl.classList.contains("is-open")) {
      closeNav();
    }
  });

  window.addEventListener("resize", () => {
    if (!window.matchMedia("(max-width: 860px)").matches) closeNav();
  });
}

async function boot() {
  bindShell();
  const response = await fetch(`${CONTENT}/wiki.json`);
  if (!response.ok) {
    articleEl.innerHTML = "<p>无法读取 wiki.json。</p>";
    return;
  }
  const manifest = await response.json();
  pages = manifest.pages || [];
  await loadPage();
}

window.addEventListener("hashchange", () => {
  if (parseHash() === lastSlug) return;
  loadPage().catch((error) => {
    statusEl.textContent = String(error.message || error);
  });
});

boot().catch((error) => {
  articleEl.innerHTML = `<p>${escapeHtml(error.message || error)}</p>`;
});
