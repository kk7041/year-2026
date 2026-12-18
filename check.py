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
if not manifest_path.exists():
    errors.append("missing content/wiki.json")
else:
    manifest = json.loads(manifest_path.read_text())
    pages = manifest.get("pages") or []
    if not pages:
        errors.append("wiki.json has no pages")
    first_by_section: dict[str, str] = {}
    sections: list[str] = []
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
        path = ROOT / "content" / str(file)
        if not path.exists():
            errors.append(f"missing content/{file}")
        elif not path.read_text().strip():
            errors.append(f"empty content/{file}")
    for section, title in first_by_section.items():
        if title != "项目概览":
            errors.append(f"{section} first page is {title!r}, expected 项目概览")
    if len(sections) < 8:
        errors.append(f"expected at least 8 project sections, got {len(sections)}")
    overview = ROOT / "content" / "overview.md"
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
    html = (ROOT / "index.html").read_text()
    if 'id="wiki-nav"' not in html:
        errors.append("index.html missing wiki sidebar")
    if "./wiki.js" not in html and "wiki.js" not in html:
        errors.append("index.html missing wiki.js")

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
