#!/usr/bin/env python3
"""Fail if the baked GitHub year data no longer adds up."""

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

html = (ROOT / "index.html").read_text()
for needle in (
    f"{totals['contributions']:,}",
    f"{totals['commits']:,}",
    f"{totals['pullRequests']:,}",
    str(totals["reposCreated"]),
    str(totals["activeDays"]),
    str(totals["longestStreak"]),
    str(totals["peakDayCount"]),
):
    if needle not in html:
        errors.append(f"index.html missing {needle!r}")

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
