"""outputs/<id>/summary.json files -> result.csv.

  python tool/report.py --outputs approach1_pipeline/outputs --csv approach1_pipeline/result.csv

The two similarity columns are the share of generations whose test behaves like the developer's
(same run log, same coverage, same mutants killed). The other columns give the parts.
"""
from __future__ import annotations

import argparse
import csv
import json
from pathlib import Path


def share(match: str) -> float:
    a, b = match.split("/")
    return round(int(a) / int(b), 2) if int(b) else 0.0


def main() -> None:
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--outputs", required=True)
    ap.add_argument("--csv", required=True)
    a = ap.parse_args()
    rows = []
    for f in sorted(Path(a.outputs).glob("*/summary.json")):
        r = json.loads(f.read_text())
        sm, fx = r["smelly"], r["fixed"]
        smells_file = f.parent / "smells.json"
        smells = sorted({x["smell"] for x in json.loads(smells_file.read_text())}) if smells_file.exists() else []
        rows.append({
            "project name": r["project"], "scenario name": r["scenario"],
            "identified smells": "; ".join(smells),
            "similarity score with smelly scenario": share(sm["match"]),
            "similarity score with fixed scenario": share(fx["match"]),
            "scenario changed": r["scenario_changed"],
            "smelly: tests passing": " ".join(x or "-" for x in sm["passed"]),
            "fixed: tests passing": " ".join(x or "-" for x in fx["passed"]),
            "smelly: developer's mutant kills also killed": " ".join(x or "-" for x in sm["mutants_killed"]),
            "fixed: developer's mutant kills also killed": " ".join(x or "-" for x in fx["mutants_killed"]),
            "smelly: coverage Jaccard": sm["coverage_jaccard"], "fixed: coverage Jaccard": fx["coverage_jaccard"],
            "smelly: lexical cosine": sm["lexical_cosine"], "fixed: lexical cosine": fx["lexical_cosine"],
            "smelly: embedding cosine": sm["embedding_cosine"], "fixed: embedding cosine": fx["embedding_cosine"],
        })
    with open(a.csv, "w", newline="") as out:
        w = csv.DictWriter(out, fieldnames=list(rows[0]))
        w.writeheader()
        w.writerows(rows)
    print(f"{a.csv}: {len(rows)} subjects")


if __name__ == "__main__":
    main()
