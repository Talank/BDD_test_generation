"""Smelly vs fixed scenario, with a given fix and a given prompt builder: generate N times, run, compare.

  python tool/experiment.py --builder final --fix reference --n 3 --out experiments/final [--ids S4]

For each subject and condition (smelly = original scenario, fixed = scenario after the fix):
  <out>/<id>/<condition>/developer/run.json        the developer's step definitions, run
  <out>/<id>/<condition>/genK.ts (+ .prompt.md, .json, genK/run.json, genK.eval.json)
Writes <out>/results.csv. --fix reference uses subjects/<id>/reference_fix (from the fix report);
--fix <dir> uses <dir>/<id>/fixed.feature and changes.diff (a pipeline's own fixes).
Subjects whose application is not on this machine (no app_dir in data.csv) are compared on code only.
"""
from __future__ import annotations

import argparse
import csv
import json
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

import bdd
import evaluate
import fix
import mutate
import generate
import run_test
import subject as subj


def conditions(s: dict, fix_dir: str) -> dict:
    sid = s["id"]
    d = subj.SUBJECTS / sid / "reference_fix" if fix_dir == "reference" else Path(fix_dir).resolve() / sid
    fixed, diff = (d / "fixed.feature").read_text(), (d / "changes.diff").read_text()
    return {"smelly": ((subj.SUBJECTS / sid / "original.feature").read_text(), ""), "fixed": (fixed, diff)}


def dev_code(s: dict, diff: str) -> str:
    code = subj.dev_steps(s).read_text()
    for old, new in fix.parse_diff(diff) if diff.strip() else []:
        code = code.replace(old, new)
    return code


def scenario_lines(s: dict, out: Path) -> list[str]:
    """App lines the developer's smelly-scenario run executed more often than an empty scenario does,
    i.e. the code the scenario's steps run, not start-up code. These are the lines that get mutants."""
    boot = out / "boot" / "run.json"
    if not boot.exists():
        run_test.run(s, "Feature: boot\n  Scenario: boot\n", {}, out / "boot")
    boot_hits = json.loads(boot.read_text())["hits"]
    dev_hits = json.loads((out / "smelly" / "developer" / "run.json").read_text())["hits"]
    return [line for line, n in dev_hits.items() if n > boot_hits.get(line, 0)]


def check(s: dict, condition: str, feature: str, diff: str, out: Path, n: int) -> list[dict]:
    """Run the developer's and the generated step definitions (out/<condition>/genK.ts) and compare them."""
    d = out / condition
    files, _ = fix.apply(s, feature, diff) if diff.strip() else ({}, None)
    dev_feature = feature if diff.strip() else (subj.SUBJECTS / s["id"] / "original.feature").read_text()
    dev_run = dev_kills = ids = None
    if s["runnable"]:
        dev_run = run_test.run(s, dev_feature, files, d / "developer")
        ids = [m["id"] for m in mutate.make(bdd.ROOT / s["repo"], scenario_lines(s, out), s["app_dir"], out / "mutants")]
        dev_kills = run_test.run_mutants(s, dev_feature, files, out / "mutants", ids, d / "developer")
    rows = []
    for k in range(1, n + 1):
        gen = d / f"gen{k}{s['ext']}"
        code = gen.read_text()
        gen_run = gen_kills = None
        if s["runnable"]:
            gen_files = run_test.generated_files(s, code)
            gen_run = run_test.run(s, feature, gen_files, d / f"gen{k}")
            if gen_run["steps"] and all(x["status"] == "passed" for x in gen_run["steps"]):
                gen_kills = run_test.run_mutants(s, feature, gen_files, out / "mutants", ids, d / f"gen{k}")
        e = evaluate.compare(code, dev_code(s, diff), gen_run, dev_run, gen_kills, dev_kills, s["ext"])
        gen.with_suffix(".eval.json").write_text(json.dumps(e, indent=2) + "\n")
        rows.append({"subject": s["id"], "condition": condition, "run": k, **e})
        print(s["id"], condition, k, {x: e.get(x) for x in ("passed", "match", "coverage_jaccard", "mutants_killed",
                                                                  "lexical_cosine", "first_difference")}, flush=True)
    return rows


def main() -> None:
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--builder", default="final", choices=["final", "muhaimeen"])
    ap.add_argument("--fix", default="reference")
    ap.add_argument("--n", type=int, default=1)
    ap.add_argument("--out", required=True)
    ap.add_argument("--data", default=str(bdd.ROOT / "approach1_pipeline" / "data.csv"))
    ap.add_argument("--ids", nargs="*")
    a = ap.parse_args()
    out = Path(a.out).resolve()
    subjects = [subj.load(r["id"]) for r in bdd.read_subjects(Path(a.data), a.ids)]

    jobs = [(s, c, feat, diff, out / s["id"] / c / f"gen{k}{s['ext']}")
            for s in subjects for c, (feat, diff) in conditions(s, a.fix).items() for k in range(1, a.n + 1)]
    with ThreadPoolExecutor(4) as pool:
        list(pool.map(lambda j: j[4].exists() or generate.generate(j[0], j[2], j[3], a.builder, j[4]), jobs))

    rows = []
    for s in subjects:
        for c, (feat, diff) in conditions(s, a.fix).items():
            rows += check(s, c, feat, diff, out / s["id"], a.n)
    with open(out / "results.csv", "w", newline="") as f:
        w = csv.DictWriter(f, fieldnames=sorted({k for r in rows for k in r}, key=lambda k: list(rows[0]).index(k)
                                                if k in rows[0] else 99))
        w.writeheader()
        w.writerows(rows)


if __name__ == "__main__":
    main()
