"""Score the generated step definitions of one subject against the developer's, for both conditions.

  python tool/score.py --subject S4 --dir approach1_pipeline/outputs/S4

Reads <dir>/smelly/genK.ts, <dir>/fixed/genK.ts, <dir>/fixed.feature and <dir>/changes.diff (no fix: the
original scenario is used). Runs everything (tool/experiment.check) and writes <dir>/summary.json:
per condition, how many generations match the developer's test, and the mean of each measure.
"""
from __future__ import annotations

import argparse
import json
import statistics
from pathlib import Path

import experiment
import subject as subj


def summarize(rows: list[dict]) -> dict:
    out = {"generations": len(rows), "match": f"{sum(bool(r.get('match')) for r in rows)}/{len(rows)}"}
    for key in ("coverage_jaccard", "lexical_cosine", "embedding_cosine"):
        values = [r[key] for r in rows if r.get(key) is not None]
        out[key] = round(statistics.mean(values), 4) if values else None
    out["passed"] = [r.get("passed") for r in rows]
    out["mutants_killed"] = [r.get("mutants_killed") for r in rows]
    return out


def score(sid: str, d: Path) -> dict:
    s = subj.load(sid)
    original = (subj.SUBJECTS / sid / "original.feature").read_text()
    fixed = (d / "fixed.feature").read_text() if (d / "fixed.feature").exists() else original
    diff = (d / "changes.diff").read_text() if (d / "changes.diff").exists() else ""
    n = len(list((d / "smelly").glob(f"gen*{s['ext']}")))
    result = {"subject": sid, "project": s["project"], "scenario": s["scenario"],
              "scenario_changed": fixed.strip() != original.strip()}
    for condition, feature, dff in (("smelly", original, ""), ("fixed", fixed, diff)):
        result[condition] = summarize(experiment.check(s, condition, feature, dff, d, n))
    (d / "summary.json").write_text(json.dumps(result, indent=2) + "\n")
    return result


def main() -> None:
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--subject", required=True)
    ap.add_argument("--dir", required=True)
    a = ap.parse_args()
    print(json.dumps(score(a.subject, Path(a.dir).resolve()), indent=2))


if __name__ == "__main__":
    main()
