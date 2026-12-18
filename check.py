#!/usr/bin/env python3
"""Fail if year data or the wiki nav no longer add up."""

from __future__ import annotations

import json
import pathlib
import sys

ROOT = pathlib.Path(__file__).resolve().parent
data = json.loads((ROOT / "data.json").read_text())
errors: list[str] = []


def eq(name: str, got, expected) -> None:
    if got != expected:
        errors.append(f"{name}: got {got!r}, expected {expected!r}")


totals = data["totals"]
day_sum = sum(d["count"] for d in data["days"])
commit_sum = sum(r["commits"] for r in data["commitsByRepo"])
pr_sum = sum(r["prs"] for r in data["prsByRepo"])
month_sum = sum(m["count"] for m in data["months"])
weekday_sum = sum(d["count"] for d in data["weekdays"])
active = sum(1 for d in data["days"] if d["count"] > 0)

eq("days vs contributions", day_sum, totals["contributions"])
eq("months vs contributions", month_sum, totals["contributions"])
eq("weekdays vs contributions", weekday_sum, totals["contributions"])
eq("commits by repo", commit_sum, totals["commits"])
eq("prs by repo", pr_sum, totals["pullRequests"])
eq("active days", active, totals["activeDays"])
eq("calendar length", len(data["days"]), totals["calendarDays"])
eq("year", data["year"], 2026)
eq("user", data["user"], "kk7041")

manifest_path = ROOT / "content" / "wiki.json"
content_dir = ROOT / "content"
if not manifest_path.exists():
    errors.append("missing content/wiki.json")
else:
    manifest = json.loads(manifest_path.read_text())
    pages = manifest.get("pages") or []
    if not pages:
        errors.append("wiki.json has no pages")
    first_by_section: dict[str, str] = {}
    sections: list[str] = []
    titles_by_section: dict[str, list[str]] = {}
    all_md = ""
    for page in pages:
        section = page.get("section")
        title = page.get("title")
        slug = page.get("slug")
        file = page.get("file")
        if not section:
            errors.append(f"page {slug!r} missing section")
            continue
        if section not in first_by_section:
            first_by_section[section] = title
            sections.append(section)
        titles_by_section.setdefault(section, []).append(title)
        path = content_dir / str(file)
        if not path.exists():
            errors.append(f"missing content/{file}")
        else:
            text = path.read_text()
            all_md += text + "\n"
            if not text.strip():
                errors.append(f"empty content/{file}")
    for section, title in first_by_section.items():
        if title != "项目概览":
            errors.append(f"{section} first page is {title!r}, expected 项目概览")

    team_repos = [
        r["repo"] for r in data["commitsByRepo"] if r["repo"].startswith("aicodewith-team/")
    ]
    for repo in team_repos:
        short = repo.split("/", 1)[1]
        if short not in all_md and repo not in all_md:
            errors.append(f"team repo {repo} not mentioned in wiki pages")

    personal_repos = [
        r["repo"] for r in data["commitsByRepo"] if r["repo"].startswith("kk7041/")
    ]
    architecture_sections = [
        section
        for section, titles in titles_by_section.items()
        if "架构" in titles or any("架构" in t for t in titles)
    ]
    if len(architecture_sections) < 4:
        errors.append(
            f"expected personal architecture pages, got {len(architecture_sections)}"
        )
    for repo in personal_repos:
        short = repo.split("/", 1)[1]
        if short not in all_md and repo not in all_md:
            errors.append(f"personal repo {repo} not mentioned in wiki pages")

    overview = content_dir / "overview.md"
    if overview.exists():
        text = overview.read_text()
        for needle in (
            str(totals["contributions"]),
            str(totals["commits"]),
            str(totals["pullRequests"]),
            str(totals["activeDays"]),
            str(totals["longestStreak"]),
            str(totals["peakDayCount"]),
        ):
            if needle not in text:
                errors.append(f"overview.md missing {needle!r}")
    for needle in (
        "Cloudflare",
        "Durable Object",
        "assets.aicodewith.ai",
        "aicodewith_agent",
        "proxy_project",
        "aicodewith_web",
        "Dokploy",
        "Hyperdrive",
        "user_upload/",
        "mcp_upload/",
        "api_upload/",
        "GetLogs",
        "zeus_memory",
        "tiny-meadow",
        "dokploy.mergio.dev",
        "mac-ssh.tbug.cc",
        "wecom-mcp.tbug.cc",
        "harness.tbug.cc",
        "api.tbug.cc",
        "BandwagonHost",
        "KiwiVM",
        "DGX Spark",
        "cloudflared",
        "IdentitiesOnly",
        "tbug_zeus",
        "tbug_harness",
        "grafana.aicodewith.com",
        "exit-sea",
        "tb-ug",
        "claude_code",
        "test_claude_code",
        "payload_cms",
        "zeus_sessions",
        "owner_read",
        "yongxing",
        "apk:{key_hash}",
        "UPSTASH",
        "DialogShell",
        "billing-portal",
        "#27272a",
        "catalog_tabs",
        "image_studio",
        "video_studio",
        "永远都是 agent",
        "第一个版本就不能硬编码",
        "invoiceSelected",
        "spend_rebate_progress_cny",
        "pelicanChatModels",
        "能力市场",
        "<<studio_refs>>",
        "3 月 8 日",
        "Havliand_Agent",
        "acw-support-console",
        "happymomo_desktop",
        "进程内 cibot",
        "pelican-test",
    ):
        if needle not in all_md:
            errors.append(f"wiki pages missing {needle!r}")

    numbers = (content_dir / "numbers.md").read_text() if (content_dir / "numbers.md").exists() else ""
    for needle in ('id="calendar"', 'id="months"', 'id="weekdays"', 'id="repos"'):
        if needle not in numbers:
            errors.append(f"numbers.md missing {needle}")
    html = (ROOT / "index.html").read_text()
    if 'id="wiki-nav"' not in html:
        errors.append("index.html missing wiki sidebar")
    if "./wiki.js" not in html and "wiki.js" not in html:
        errors.append("index.html missing wiki.js")
    js = (ROOT / "wiki.js").read_text()
    if "hydrateCharts" not in js or "data.json" not in js:
        errors.append("wiki.js missing calendar hydration")

if errors:
    print("FAIL")
    for line in errors:
        print(" ", line)
    sys.exit(1)

print(
    f"ok  {totals['contributions']} contributions  "
    f"{totals['commits']} commits  {totals['pullRequests']} PRs  "
    f"{active} active days"
)
