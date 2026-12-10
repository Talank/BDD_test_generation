"""Make a blinded folder for an independent judge: the developer's step definitions and each generation,
with every step pattern replaced by its step number, under random names. The key stays outside the folder.

  python tool/blind.py --experiment approach1_pipeline/outputs --out approach1_pipeline/judge
  python tool/blind.py --experiment approach1_pipeline/outputs --unblind approach1_pipeline/judge/verdicts.csv

The judge writes verdicts.csv (subject, candidate, verdict, differences); --unblind maps it back with the key
and writes <experiment>/judge_verdicts.csv (subject, condition, generation, verdict, differences).
"""
from __future__ import annotations

import argparse
import csv
import json
import random
from pathlib import Path

import bdd
import subject as subj


def numbered(code: str, steps: list[dict], ext: str) -> str:
    defs = bdd.step_defs(code, ext)
    for d in sorted(defs, key=lambda d: -d["lit"][0]):
        nums = [str(i + 1) for i, s in enumerate(steps) if bdd.matches(d, s["text"])] or ["?"]
        code = code[:d["lit"][0]] + f"'<step {', '.join(nums)}>'" + code[d["lit"][1]:]
    return code


def main() -> None:
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--experiment", required=True)
    ap.add_argument("--out")
    ap.add_argument("--unblind", help="the judge's verdicts.csv")
    a = ap.parse_args()
    exp, out = Path(a.experiment), Path(a.out or ".")
    if a.unblind:
        key = json.loads((exp / "judge_key.json").read_text())
        rows = []
        for r in csv.DictReader(open(a.unblind)):
            name = r["candidate"] if r["candidate"].startswith("candidate_") else f"candidate_{r['candidate']}"
            hit = next(v for k, v in key.items() if k.startswith(f"{r['subject']}/{name}"))
            condition, gen = hit.split("/")
            rows.append({"subject": r["subject"], "condition": condition, "generation": gen, "verdict": r["verdict"],
                         "differences": r["differences"]})
        with open(exp / "judge_verdicts.csv", "w", newline="") as f:
            w = csv.DictWriter(f, fieldnames=list(rows[0]))
            w.writeheader()
            w.writerows(sorted(rows, key=lambda r: (r["subject"], r["condition"], r["generation"])))
        print(f"{len(rows)} verdicts -> {exp / 'judge_verdicts.csv'}")
        return
    rng, key = random.Random(7), {}
    for sd in sorted(p for p in exp.iterdir() if p.is_dir() and (p / "smelly").is_dir()):
        sid = sd.name
        original = (subj.SUBJECTS / sid / "original.feature").read_text()
        own = sd / "fixed.feature"                                     # a pipeline's own fix, else the reference fix
        fixed = (own if own.exists() else subj.SUBJECTS / sid / "reference_fix" / "fixed.feature").read_text()
        (out / sid).mkdir(parents=True, exist_ok=True)
        s = subj.load(sid)
        ext = s["ext"]
        (out / sid / f"developer{ext}").write_text(numbered(subj.dev_steps(s).read_text(), bdd.steps(original), ext))
        gens = [(c, g) for c in ("smelly", "fixed") for g in sorted((sd / c).glob(f"gen*{ext}"))]
        rng.shuffle(gens)
        for i, (c, g) in enumerate(gens):
            name = f"candidate_{chr(65 + i)}{ext}"
            feature = original if c == "smelly" else fixed
            (out / sid / name).write_text(numbered(g.read_text(), bdd.steps(feature), ext))
            key[f"{sid}/{name}"] = f"{c}/{g.name}"
    (exp / "judge_key.json").write_text(json.dumps(key, indent=2) + "\n")
    print(f"{len(key)} candidates in {out}; key in {exp / 'judge_key.json'}")


if __name__ == "__main__":
    main()
