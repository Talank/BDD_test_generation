"""Approach 1, one subject: identify smells -> fix the scenario -> generate (smelly and fixed) -> score.

  python tool/pipeline.py --subject S4 --out approach1_pipeline/outputs/S4 --n 3

  1 identify   prompts/identify_smells.txt (sees the developer's step definitions)  -> smells.json
  2 fix        prompts/fix_scenario.txt, rule-checked, one call (only if a smell was found)
                                                                  -> fixed.feature, changes.diff, fix_check.json
  3 generate   prompts/generate_step_defs.md, once per condition by default (never sees the developer's step definitions)
                                                                  -> smelly/genK.ts, fixed/genK.ts
  4 score      run in Docker, compare with the developer's test     -> summary.json

--without-step-defs: steps 1 and 2 become one prompt, prompts/fix_without_step_defs.txt, which sees the project code
(as the generator does) but not the developer's step definitions; the fix may only reword steps.
"""
from __future__ import annotations

import argparse
import json
from pathlib import Path

import bdd
import build_prompt
import fix
import generate
import llm
import score
import subject as subj


def identify(s: dict, out: Path) -> list[dict]:
    sid = s["id"]
    prompt = ((bdd.ROOT / "prompts" / "identify_smells.txt").read_text()
              .replace("{{SCENARIO}}", (subj.SUBJECTS / sid / "original.feature").read_text().strip())
              .replace("{{STEP_DEFINITIONS}}", subj.dev_steps(s).read_text().strip())
              .replace("{{CATALOG}}", (bdd.ROOT / "prompts" / "smell_catalog.csv").read_text().strip()))
    smells = json.loads(llm.code_block(llm.ask(prompt, out / "records" / "identify.json"), ("json",)) or "[]")
    (out / "smells.json").write_text(json.dumps(smells, indent=2) + "\n")
    return smells


def fix_without_step_defs(s: dict, out: Path) -> list[dict]:
    original = (subj.SUBJECTS / s["id"] / "original.feature").read_text()
    code = build_prompt.build(bdd.ROOT / s["repo"], original, [original], s["target"], s["feature_dir"])
    prompt = ((bdd.ROOT / "prompts" / "fix_without_step_defs.txt").read_text()
              .replace("{{SCENARIO}}", original.strip())
              .replace("{{PROJECT_CODE}}", code[code.index("# PROJECT CODE"):code.index("# SCENARIO")].strip())
              .replace("{{CATALOG}}", (bdd.ROOT / "prompts" / "smell_catalog.csv").read_text().strip()))
    answer = llm.ask(prompt, out / "records" / "fix.json")
    smells = json.loads(llm.code_block(answer, ("json",)) or "[]")
    fixed = llm.code_block(answer, ("gherkin", "feature")) if smells else original
    ok = len(bdd.steps(fixed)) == len(bdd.steps(original))
    (out / "smells.json").write_text(json.dumps(smells, indent=2) + "\n")
    (out / "fixed.feature").write_text(fixed if ok else original)
    (out / "changes.diff").write_text("")
    (out / "fix_check.json").write_text(json.dumps({"ok": ok}, indent=2) + "\n")
    return smells


def run(sid: str, out: Path, n: int, without_step_defs: bool = False) -> dict:
    s = subj.load(sid)
    out.mkdir(parents=True, exist_ok=True)
    if without_step_defs:
        smells = fix_without_step_defs(s, out)
    elif smells := identify(s, out):
        fix.fix(s, out)
    else:
        (out / "fixed.feature").write_text((subj.SUBJECTS / sid / "original.feature").read_text())
        (out / "changes.diff").write_text("")
    features = {"smelly": ((subj.SUBJECTS / sid / "original.feature").read_text(), ""),
                "fixed": ((out / "fixed.feature").read_text(), (out / "changes.diff").read_text())}
    for condition, (feature, diff) in features.items():
        for k in range(1, n + 1):
            gen = out / condition / f"gen{k}{s['ext']}"
            if not gen.exists():
                generate.generate(s, feature, diff, "final", gen)
    result = score.score(sid, out)
    result["identified_smells"] = sorted({x["smell"] for x in smells})
    (out / "summary.json").write_text(json.dumps(result, indent=2) + "\n")
    return result


def main() -> None:
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--subject", required=True)
    ap.add_argument("--out", required=True)
    ap.add_argument("--n", type=int, default=1)
    ap.add_argument("--without-step-defs", action="store_true")
    a = ap.parse_args()
    print(json.dumps(run(a.subject, Path(a.out).resolve(), a.n, a.without_step_defs), indent=2))


if __name__ == "__main__":
    main()
