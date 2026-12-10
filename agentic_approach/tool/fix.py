"""Fix a smelly scenario with prompts/fix_scenario.txt, then check the fix against the rule:
the same steps (none added, removed, split or merged), each still running the same step definition,
and only step patterns changed in the step definitions.

  python tool/fix.py --subject S4 --out approach1_pipeline/outputs/S4           # fix with the LLM
  python tool/fix.py --subject S4 --out approach2_agentic/outputs/S4 --check   # only check <out>/fixed.feature

Writes fixed.feature, changes.diff, fix_check.json (and the LLM record) to --out. One LLM call: each prompt is sent once.
The Cucumber keyword of a step definition (Given/When/Then) may change with its pattern; they are interchangeable.
"""
from __future__ import annotations

import argparse
import json
import re
from pathlib import Path

import bdd
import llm
import subject as subj

PROMPT = bdd.ROOT / "prompts" / "fix_scenario.txt"


def parse_diff(diff: str) -> list[tuple[str, str]]:
    old = [l[1:].strip() for l in diff.splitlines() if l.startswith("-") and not l.startswith("---")]
    new = [l[1:].strip() for l in diff.splitlines() if l.startswith("+") and not l.startswith("+++")]
    return list(zip(old, new)) if len(old) == len(new) else [("<unpaired>", "")]


def apply(s: dict, fixed: str, diff: str) -> tuple[dict[str, str], dict]:
    """The step files with the fix's pattern changes, and the rule check."""
    repo = bdd.ROOT / s["repo"]
    original = (subj.SUBJECTS / s["id"] / "original.feature").read_text()
    files, problems = {}, []
    for old, new in parse_diff(diff):
        hit = next((f for f in {d["file"] for d in bdd.bindings_for(repo, original) if d}
                    if any(l.strip() == old for l in (files.get(f) or (repo / f).read_text()).splitlines())), None)
        if not hit:
            problems.append(f"changed line not found in the step definitions: {old[:100]}")
            continue
        lines = (files.get(hit) or (repo / hit).read_text()).split("\n")
        i = next(i for i, l in enumerate(lines) if l.strip() == old)
        lines[i] = lines[i][:len(lines[i]) - len(lines[i].lstrip())] + new
        files[hit] = "\n".join(lines)
    for f, text in files.items():
        before, after = bdd.step_defs((repo / f).read_text(), Path(f).suffix), bdd.step_defs(text, Path(f).suffix)
        strip = lambda d: re.sub(r"^\s*@?(Given|When|Then|And|But)\b", "",
                                 d["code"].replace(d["code"][d["lit"][0] - d["start"]:d["lit"][1] - d["start"]], ""))
        if len(before) != len(after) or any(re.sub(r"\s", "", strip(a)) != re.sub(r"\s", "", strip(b))
                                             for a, b in zip(before, after)):
            problems.append(f"{f}: more than a step pattern changed")

    def runs(feature: str, patched: dict) -> list:
        defs = []
        for p in bdd.code_files(repo):
            rel = p.relative_to(repo).as_posix()
            for d in bdd.step_defs(patched.get(rel) or p.read_text(errors="ignore"), p.suffix):
                defs.append((rel, d["start"], d))
        out = []
        for st in bdd.steps(feature):
            hits = [(f, start) for f, start, d in defs if bdd.matches(d, st["text"])]
            out.append(hits)
        return out

    so, sf = bdd.steps(original), bdd.steps(fixed)
    if len(so) != len(sf):
        problems.append(f"{len(so)} steps before the fix, {len(sf)} after")
    for i, (a, b) in enumerate(zip(runs(original, {}), runs(fixed, files))):
        if len(b) != 1 or [x[0] for x in a] != [x[0] for x in b] or len(a) != len(b):
            problems.append(f"step {i + 1} ({sf[i]['text'][:60]}) no longer runs the same single step definition")
    check = {"ok": not problems, "problems": problems, "steps_changed": sum(x != y for x, y in zip(so, sf)),
             "patterns_changed": len(files and parse_diff(diff))}
    return files, check


def fix(s: dict, out: Path) -> dict:
    sid = s["id"]
    prompt = (PROMPT.read_text().replace("{{SCENARIO}}", (subj.SUBJECTS / sid / "original.feature").read_text().strip())
              .replace("{{STEP_DEFINITIONS}}", subj.dev_steps(s).read_text().strip()))
    answer = llm.ask(prompt, out / "records" / "fix.json")
    fixed = llm.code_block(answer, ("gherkin", "feature", ""))
    diff = llm.code_block(answer, ("diff",)) if "```diff" in answer else ""
    files, check = apply(s, fixed, diff)
    (out / "fixed.feature").write_text(fixed)
    (out / "changes.diff").write_text(diff)
    (out / "fix_check.json").write_text(json.dumps(check, indent=2) + "\n")
    return check


def main() -> None:
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--subject", required=True)
    ap.add_argument("--out", required=True)
    ap.add_argument("--check", action="store_true", help="check an existing fixed.feature + changes.diff")
    a = ap.parse_args()
    out = Path(a.out).resolve()
    if a.check:
        diff = (out / "changes.diff").read_text() if (out / "changes.diff").exists() else ""
        _, result = apply(subj.load(a.subject), (out / "fixed.feature").read_text(), diff)
        (out / "fix_check.json").write_text(json.dumps(result, indent=2) + "\n")
    else:
        result = fix(subj.load(a.subject), out)
    print(json.dumps(result, indent=2))


if __name__ == "__main__":
    main()
