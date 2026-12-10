"""Small mutation analysis: does a test fail when the application code it runs is slightly wrong?

Mutants are made only on application lines (data.csv `app_dir`) that the developer's test covered:
an integer literal n -> n+1, === <-> !== (== <-> != in Java and Ruby), && <-> ||, true <-> false,
a string literal emptied, or a call statement removed or doubled.
Each mutant is one changed file, written to <dir>/<id>/<path>; the runner tries them one at a time.
MAX_MUTANTS=n keeps a fixed random sample of n mutants (for projects where one test run takes minutes).
"""
from __future__ import annotations

import json
import os
import random
import re
import shutil
from pathlib import Path

OPERATORS = [
    (r"(?<![\w.$])(\d+)(?![\w.$])", lambda m: str(int(m.group(1)) + 1)),
    (r"===", lambda m: "!=="), (r"!==", lambda m: "==="),
    (r"&&", lambda m: "||"), (r"\|\|", lambda m: "&&"),
    (r"\btrue\b", lambda m: "false"), (r"\bfalse\b", lambda m: "true"),
]
EQUALITY = [(r"(?<![=!<>])==(?!=)", lambda m: "!="), (r"!=(?!=)", lambda m: "==")]   # Java and Ruby
SKIP = {".java": ("import ", "package ", "*", "/*", "//", "@"), ".rb": ("require", "#")}
CALL_STATEMENT = re.compile(r"^(\s*)((?:await |return )?[\w$.]+(?:\([^;]*\))+;?)\s*$")


STRING = re.compile(r"(['\"])(?:\\.|(?!\1).)+\1")


def _mask_strings(line: str) -> str:
    return re.sub(r"(['\"`])(?:\\.|(?!\1).)*\1", lambda m: "_" * len(m.group(0)), line.split("//")[0])


def make(repo: Path, covered: list[str], app_dir: str, out: Path) -> list[dict]:
    shutil.rmtree(out, ignore_errors=True)
    mutants, lines_of = [], {}
    for item in sorted(covered, key=lambda x: (x.rsplit(":", 1)[0], int(x.rsplit(":", 1)[1]))):
        f, n = item.rsplit(":", 1)
        if not app_dir or not f.startswith(app_dir.rstrip("/") + "/"):
            continue
        lines = lines_of.setdefault(f, (repo / f).read_text().split("\n"))
        line = lines[int(n) - 1]
        ext = Path(f).suffix
        if line.lstrip().startswith(SKIP.get(ext, ("import ", "export *", "export {", "export type", "*", "/*", "//"))):
            continue
        masked = _mask_strings(line)
        operators = OPERATORS + (EQUALITY if ext in SKIP else [])
        variants = [line[:m.start()] + fn(m) + line[m.end():] for rx, fn in operators for m in re.finditer(rx, masked)]
        variants += [line[:m.start() + 1] + line[m.end() - 1:] for m in STRING.finditer(line.split("//")[0])
                     if not re.search(r"(require|import)\s*\(?\s*$", line[:m.start()])
                     and not (ext == ".java" and m.group(0)[0] == "'")]                # Java char literal
        call = CALL_STATEMENT.match(line)
        if call and not call.group(2).startswith("return"):
            variants += [call.group(1) + "/* removed */", line + " " + call.group(2).strip()]
        mutants += [{"file": f, "line": int(n), "before": line.strip(), "after": v, "lines": lines} for v in variants]
    if os.environ.get("MAX_MUTANTS") and len(mutants) > int(os.environ["MAX_MUTANTS"]):     # slow projects: a sample
        keep = sorted(random.Random(0).sample(range(len(mutants)), int(os.environ["MAX_MUTANTS"])))
        mutants = [mutants[i] for i in keep]
    for i, m in enumerate(mutants):
        m["id"] = f"m{i + 1:03d}"
        changed = m.pop("lines").copy()
        changed[m["line"] - 1] = m["after"]
        m["after"] = m["after"].strip()
        (out / m["id"] / m["file"]).parent.mkdir(parents=True, exist_ok=True)
        (out / m["id"] / m["file"]).write_text("\n".join(changed))
    mutants = [{k: m[k] for k in ("id", "file", "line", "before", "after")} for m in mutants]
    (out / "mutants.json").write_text(json.dumps(mutants, indent=1) + "\n")
    return mutants


def read_results(out: Path) -> dict[str, bool]:
    """{mutant id: killed} from the runner's mutants.txt ("<id> <exit code>" per line)."""
    f = out / "mutants.txt"
    return {l.split()[0]: l.split()[1] != "0" for l in f.read_text().splitlines() if l.strip()} if f.exists() else {}
