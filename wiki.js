const CONTENT = "content";

const navEl = document.getElementById("wiki-nav");
const articleEl = document.getElementById("wiki-article");
const titleEl = document.getElementById("wiki-page-title");
const crumbEl = document.getElementById("wiki-crumb");
const pagerEl = document.getElementById("wiki-pager");
const statusEl = document.getElementById("wiki-status");

let pages = [];
let lastSlug = "";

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

function renderNav(active) {
  navEl.innerHTML = groupPages()
    .map((group) => {
      const items = group.pages
        .map((page) => {
          const cls = page.slug === active ? " is-active" : "";
          return `<a class="wiki-link${cls}" href="#/${page.slug}">${escapeHtml(page.title)}</a>`;
        })
        .join("");
      return `<div class="wiki-group"><p class="wiki-group-title">${escapeHtml(group.section)}</p>${items}</div>`;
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
  statusEl.textContent = "";
  window.scrollTo(0, 0);
}

async function boot() {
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
