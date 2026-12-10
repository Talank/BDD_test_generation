"""Generate step definitions for a scenario, without showing the model the developer's step definitions.

  python tool/generate.py --subject S4 --feature fixed.feature [--fix-diff changes.diff] \
      --builder final|muhaimeen --out gen.ts

--builder final      tool/build_prompt.py + prompts/generate_step_defs.md (the default)
--builder muhaimeen  tool/prompt_builder_muhaimeen.js + prompts/generate_step_defs_muhaimeen.md, unchanged
The scenario's own step definitions are held out in both. For a fixed scenario pass the fix's diff, so
the held-out definitions are found by their new patterns. Writes --out, <out>.prompt.md and <out>.json.
"""
from __future__ import annotations

import argparse
import shutil
import subprocess
import tempfile
from pathlib import Path

import bdd
import build_prompt
import fix
import llm
import subject as subj


def prompt_for(s: dict, feature: str, diff: str, builder: str) -> str:
    repo = bdd.ROOT / s["repo"]
    original = (subj.SUBJECTS / s["id"] / "original.feature").read_text()
    if builder == "final":
        return build_prompt.build(repo, feature, [original], s["target"], s["feature_dir"])
    files, _ = fix.apply(s, feature, diff) if diff.strip() else ({}, None)
    with tempfile.TemporaryDirectory() as tmp:
        copy = Path(tmp) / "repo"
        shutil.copytree(repo, copy, ignore=shutil.ignore_patterns(".git", "node_modules"))
        for rel, text in files.items():
            (copy / rel).write_text(text)
        (copy / "_target.feature").write_text(feature)
        r = subprocess.run(["node", str(bdd.ROOT / "tool" / "prompt_builder_muhaimeen.js"), "--repo", str(copy),
                            "--gherkin", str(copy / "_target.feature"),
                            "--template", str(bdd.ROOT / "prompts" / "generate_step_defs_muhaimeen.md")],
                           capture_output=True, text=True, check=True)
        return r.stdout


def generate(s: dict, feature: str, diff: str, builder: str, out: Path) -> str:
    prompt = prompt_for(s, feature, diff, builder)
    out.parent.mkdir(parents=True, exist_ok=True)
    out.with_suffix(".prompt.md").write_text(prompt)
    code = llm.code_block(llm.ask(prompt, out.with_suffix(".json")))
    out.write_text(code)
    return code


def main() -> None:
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--subject", required=True)
    ap.add_argument("--feature", required=True)
    ap.add_argument("--fix-diff", default="")
    ap.add_argument("--builder", default="final", choices=["final", "muhaimeen"])
    ap.add_argument("--out", required=True)
    a = ap.parse_args()
    diff = Path(a.fix_diff).read_text() if a.fix_diff else ""
    generate(subj.load(a.subject), Path(a.feature).read_text(), diff, a.builder, Path(a.out).resolve())
    print(a.out)


if __name__ == "__main__":
    main()
