"""Prepare subjects: clone the repo at its SHA, cut out the scenario, collect the developer's step definitions.

  python tool/subject.py                      # every row of data.csv
  python tool/subject.py --ids S4 S5 --data approach1_pipeline/data.csv

data.csv columns (one row per scenario):
  id             a short name, e.g. S4
  repo_url       git URL to clone
  sha            commit to check out
  feature_file   path of the feature file in the repo
  scenario       scenario title (a unique part of it is enough)
  app_dir        folder of the application code the tests exercise (coverage and mutants are taken there);
                 empty when the application is not on this machine: the tests are then not run
  manual_smells  smells found by manual analysis, ";"-separated (optional, only for the report)

Writes subjects/<id>/: subject.json, original.feature, dev_steps.<ext> (the step definitions the scenario runs).
The language comes from the step files' extension (.ts .js .java .rb); the generated file is saved next to
the developer's step file. Tests run only if app_dir is set and docker/<project>/ exists.
"""
from __future__ import annotations

import argparse
import json
import subprocess
from collections import Counter
from pathlib import Path

import bdd

SUBJECTS = bdd.ROOT / "subjects"
REPOS = bdd.ROOT / "repos"


def project(row: dict) -> str:
    return row["repo_url"].rstrip("/").removesuffix(".git").split("/")[-1]


def repo_dir(row: dict) -> Path:
    d = REPOS / project(row)
    if not d.exists():
        subprocess.run(["git", "clone", "-q", row["repo_url"], str(d)], check=True)
    if subprocess.run(["git", "-C", str(d), "rev-parse", "HEAD"], capture_output=True, text=True).stdout.strip() != row["sha"]:
        subprocess.run(["git", "-C", str(d), "checkout", "-q", row["sha"]], check=True)
    return d


def dev_steps_text(defs: list[dict]) -> str:
    seen, out = set(), []
    comment = "#" if defs and defs[0]["file"].endswith(".rb") else "//"
    for d in defs:
        if d and (d["file"], d["start"]) not in seen:
            seen.add((d["file"], d["start"]))
            out.append(f"{comment} {d['file']}\n{d['code']}")
    return "\n\n".join(out) + "\n"


def prepare(row: dict) -> dict:
    repo = repo_dir(row)
    out = SUBJECTS / row["id"]
    out.mkdir(parents=True, exist_ok=True)
    feature = bdd.one_scenario((repo / row["feature_file"]).read_text(), row["scenario"])
    defs = bdd.bindings_for(repo, feature)
    step_file = Counter(d["file"] for d in defs if d).most_common(1)[0][0]
    ext = Path(step_file).suffix
    (out / "original.feature").write_text(feature)
    (out / f"dev_steps{ext}").write_text(dev_steps_text([d for d in defs if d]))
    subject = {**row, "project": project(row), "repo": str(repo.relative_to(bdd.ROOT)), "ext": ext,
               "target": (Path(step_file).parent / bdd.LANGS[ext]["generated"]).as_posix(),
               "feature_dir": Path(row["feature_file"]).parent.as_posix(),
               "runnable": bool(row["app_dir"]) and (bdd.ROOT / "docker" / project(row)).is_dir(),
               "steps": [{"step": f"{s['keyword']} {s['text']}", "file": d and d["file"], "pattern": d and d["pattern"]}
                         for s, d in zip(bdd.steps(feature), defs)]}
    (out / "subject.json").write_text(json.dumps(subject, indent=2) + "\n")
    return subject


def load(sid: str) -> dict:
    return json.loads((SUBJECTS / sid / "subject.json").read_text())


def dev_steps(s: dict) -> Path:
    return SUBJECTS / s["id"] / f"dev_steps{s['ext']}"


def main() -> None:
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--data", default=str(bdd.ROOT / "data.csv"))
    ap.add_argument("--ids", nargs="*")
    a = ap.parse_args()
    for row in bdd.read_subjects(Path(a.data), a.ids):
        s = prepare(row)
        print(s["id"], s["project"], f"{len(s['steps'])} steps,", sum(1 for x in s["steps"] if not x["file"]), "unbound,",
              "runs in Docker" if s["runnable"] else "not run (code comparison only)")


if __name__ == "__main__":
    main()
