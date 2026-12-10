"""Gherkin and step-definition helpers: one scenario out of a feature, its steps, the step
definitions of a TS/JS project, which definition a step runs, hold-out and pattern changes."""
from __future__ import annotations

import csv
import os
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent


def read_subjects(data_csv: Path, ids: list[str] | None = None) -> list[dict]:
    rows = list(csv.DictReader(open(data_csv)))
    return [r for r in rows if not ids or r["id"] in ids]


# ---------------------------------------------------------------- Gherkin

HEADING = re.compile(r"^\s*(Feature|Background|Rule|Scenario Outline|Scenario Template|Scenario|Example|Examples|Scenarios)\s*:\s*(.*)$")
STEP = re.compile(r"^\s*(Given|When|Then|And|But|\*)\s+(.*?)\s*$")
DOC = re.compile(r'^\s*("""|```)')


def one_scenario(feature: str, title: str) -> str:
    """Feature header, Background and the scenario called `title`, with its tags and Examples."""
    lines = feature.splitlines()
    titles = [h.group(2).strip().lower() for l in lines if (h := HEADING.match(l)) and h.group(1).startswith(("Scenario", "Example"))
              and h.group(1) != "Examples"]
    wanted = title.strip().lower()
    if wanted not in titles:                                   # a unique part of the title is enough
        wanted = next(iter([x for x in titles if wanted in x]), wanted)
    if wanted not in titles:                                   # a Scenario Outline title with its <values> filled in
        wanted = next(iter([x for x in titles if re.fullmatch(re.sub(r"<[^>]+>", ".+", re.escape(x)), wanted)]), wanted)
    out, keep, tags = [], True, []
    in_doc = False
    for line in lines:
        if DOC.match(line):
            in_doc = not in_doc
        h = None if in_doc else HEADING.match(line)
        if h and h.group(1).startswith(("Scenario", "Example")) and h.group(1) not in ("Examples",):
            keep = h.group(2).strip().lower() == wanted
            if keep:
                out += tags
            tags = []
        if not in_doc and line.strip().startswith("@"):
            tags.append(line)
            continue
        if keep:
            out += tags + [line]
        tags = []
    return "\n".join(out).rstrip() + "\n"


def steps(feature: str) -> list[dict]:
    """Steps in run order (Background first); Outline placeholders filled from the first Examples row."""
    out, header, row, in_doc, in_examples = [], None, None, False, False
    for line in feature.splitlines():
        if DOC.match(line):
            in_doc = not in_doc
            continue
        if in_doc:
            continue
        h = HEADING.match(line)
        if h:
            in_examples = h.group(1) in ("Examples", "Scenarios")
            continue
        if in_examples and line.strip().startswith("|"):
            cells = [c.strip() for c in line.strip().strip("|").split("|")]
            header, row = (cells, row) if header is None else (header, row or cells)
            continue
        m = STEP.match(line)
        if m:
            out.append({"keyword": m.group(1), "text": m.group(2)})
    values = dict(zip(header or [], row or []))
    for s in out:
        s["text"] = re.sub(r"<([^>]+)>", lambda m: values.get(m.group(1), m.group(0)), s["text"])
    return out


# ---------------------------------------------------------------- code scanning

def _skip_string(code: str, i: int) -> int:
    q, i = code[i], i + 1
    while i < len(code):
        c = code[i]
        if c == "\\":
            i += 2
        elif q == "`" and code.startswith("${", i):
            i = _close(code, i + 1, "{", "}") + 1
        elif c == q:
            return i + 1
        else:
            i += 1
    return i


def _skip_regex(code: str, i: int) -> int:
    i, in_class = i + 1, False
    while i < len(code) and code[i] != "\n":
        c = code[i]
        if c == "\\":
            i += 2
            continue
        if c == "[":
            in_class = True
        elif c == "]":
            in_class = False
        elif c == "/" and not in_class:
            i += 1
            while i < len(code) and code[i].isalpha():
                i += 1
            return i
        i += 1
    return i


def _regex_allowed(code: str, i: int) -> bool:
    j = i - 1
    while j >= 0 and code[j] in " \t\r\n":
        j -= 1
    return j < 0 or code[j] in "(,=:[!&|?{};+-*%<>~^"


def blank_comments(code: str) -> str:
    """The code with comments replaced by spaces, so offsets stay valid."""
    out, i = list(code), 0
    while i < len(code):
        c = code[i]
        if c in "'\"`":
            i = _skip_string(code, i)
        elif code.startswith("//", i) or code.startswith("/*", i):
            end = code.find("\n", i) if code[i + 1] == "/" else code.find("*/", i + 2) + 2
            end = len(code) if end <= i else end
            for k in range(i, end):
                if out[k] != "\n":
                    out[k] = " "
            i = end
        elif c == "/" and _regex_allowed(code, i):
            i = _skip_regex(code, i)
        else:
            i += 1
    return "".join(out)


def _close(code: str, i: int, open_c: str, close_c: str) -> int:
    depth = 0
    while i < len(code):
        c = code[i]
        if c in "'\"`":
            i = _skip_string(code, i)
            continue
        if c == "/" and _regex_allowed(code, i) and not code.startswith(("//", "/*"), i):
            i = _skip_regex(code, i)
            continue
        if c == open_c:
            depth += 1
        elif c == close_c:
            depth -= 1
            if depth == 0:
                return i
        i += 1
    return len(code) - 1


def _literal(code: str, i: int):
    while i < len(code) and code[i] in " \t\r\n":
        i += 1
    if i < len(code) and code[i] in "'\"`":
        j = _skip_string(code, i)
        return "string", code[i + 1:j - 1], i, j
    if i < len(code) and code[i] == "/":
        j = _skip_regex(code, i)
        lit = code[i:j]
        return "regex", lit[1:lit.rfind("/")], i, j
    return None


# ---------------------------------------------------------------- languages

LANGS = {  # by step-file extension: what the generation prompt and the generated file need
    ".ts": dict(fence="typescript", code_fence="ts", framework="cucumber-js", stdlib="Node.js built-ins",
                generated="generated.steps.ts",
                state="Share values between steps the way the project does (through `this`, or through injected binding classes).\n"
                      "   Use `async function`, not arrow functions, when a step uses `this`."),
    ".java": dict(fence="java", code_fence="java", framework="cucumber-jvm", stdlib="the Java standard library",
                  generated="GeneratedSteps.java",
                  state="Share values between steps the way the project does (fields, or objects injected through the constructor).\n"
                        "   The class is `GeneratedSteps`; use the package of the folder it is saved in."),
    ".rb": dict(fence="ruby", code_fence="ruby", framework="cucumber-ruby", stdlib="the Ruby standard library",
                generated="generated_steps.rb",
                state="Share values between steps the way the project does (instance variables of the World, or its helpers)."),
}
LANGS[".js"] = {**LANGS[".ts"], "fence": "javascript", "code_fence": "js", "generated": "generated.steps.js"}


def lang(path: str) -> dict:
    return LANGS[Path(path).suffix]


# ---------------------------------------------------------------- step definitions

CALL = re.compile(r"(?<![\w.@$])(Given|When|Then|defineStep)\s*\(")
DECORATOR = re.compile(r"@(given|when|then)\s*\(")                                # cucumber-tsflow
METHOD = re.compile(r"\s*(?:(?:public|private|protected|static|async|override)\s+)*[\w$]+\s*(?:<[^>]*>)?\s*\(")
JAVA_ANNOTATION = re.compile(r"@(Given|When|Then|And|But)\s*\(")                   # cucumber-jvm
ANNOTATION = re.compile(r"\s*@[\w.]+")
JAVA_METHOD = re.compile(r"\s*(?:(?:public|private|protected|static|final|synchronized)\s+)*(?:[\w$<>\[\],.?]+\s+)?[\w$]+\s*\(")
RUBY_STEP = re.compile(r"^([ \t]*)(Given|When|Then|And|But|Step)\s*\(?\s*(/(?:\\.|[^/\n])*/[a-z]*|'(?:\\.|[^'])*'|\"(?:\\.|[^\"])*\")",
                       re.M)                                                         # cucumber-ruby


def _ruby_step_defs(code: str) -> list[dict]:
    """Given(/re/) do |x| ... end: the block ends at the first `end` (or `}`) indented like the step."""
    defs = []
    for m in RUBY_STEP.finditer(code):
        lit = m.group(3)
        kind, pattern = ("regex", lit[1:lit.rfind("/")]) if lit[0] == "/" else ("string", lit[1:-1])
        end_line = re.compile(rf"^{re.escape(m.group(1))}(end|\}})\b.*$", re.M).search(code, m.end())
        end = end_line.end() if end_line else len(code)
        defs.append({"kind": kind, "pattern": pattern, "lit": (m.start(3), m.end(3)), "start": m.start(2), "end": end,
                     "code": code[m.start(2):end]})
    return defs


def step_defs(code: str, ext: str = ".ts") -> list[dict]:
    """Every step definition in the code: {kind, pattern, lit:(start,end), start, end, code}."""
    if ext == ".rb":
        return _ruby_step_defs(code)
    clean, defs = blank_comments(code), []
    for m in JAVA_ANNOTATION.finditer(clean) if ext == ".java" else []:
        lit = _literal(clean, m.end())
        if not lit:
            continue
        pos = _close(clean, m.end() - 1, "(", ")") + 1
        while a := ANNOTATION.match(clean, pos):                                     # more annotations on the method
            pos = _close(clean, a.end(), "(", ")") + 1 if clean[a.end():a.end() + 1] == "(" else a.end()
        mm = JAVA_METHOD.match(clean, pos)
        if not mm:
            continue
        brace = clean.find("{", _close(clean, mm.end() - 1, "(", ")"))
        pattern = re.sub(r"\\(.)", r"\1", lit[1])                                  # Java string escapes: "\\d" is \d
        defs.append({"kind": lit[0], "pattern": pattern, "lit": (lit[2], lit[3]), "start": m.start(),
                     "end": _close(clean, brace, "{", "}") + 1})
    for m in CALL.finditer(clean) if ext != ".java" else []:
        lit = _literal(clean, m.end())
        if not lit:
            continue
        end = _close(clean, m.end() - 1, "(", ")") + 1
        end += clean[end:end + 1] == ";"
        defs.append({"kind": lit[0], "pattern": lit[1], "lit": (lit[2], lit[3]), "start": m.start(), "end": end})
    for m in DECORATOR.finditer(clean) if ext != ".java" else []:
        lit = _literal(clean, m.end())
        if not lit:
            continue
        pos = _close(clean, m.end() - 1, "(", ")") + 1
        while (d := re.compile(r"\s*@[\w$]+\s*\(").match(clean, pos)):
            pos = _close(clean, d.end() - 1, "(", ")") + 1
        mm = METHOD.match(clean, pos)
        if not mm:
            continue
        brace = clean.find("{", _close(clean, mm.end() - 1, "(", ")"))
        defs.append({"kind": lit[0], "pattern": lit[1], "lit": (lit[2], lit[3]), "start": m.start(),
                     "end": _close(clean, brace, "{", "}") + 1})
    for d in defs:
        d["code"] = code[d["start"]:d["end"]]
    return sorted(defs, key=lambda d: d["start"])


PARAM = {"string": r"(?:\"[^\"]*\"|'[^']*')", "int": r"-?\d+", "float": r"-?\d*\.?\d+", "word": r"[^\s]+",
         "": r".*", "bigdecimal": r"-?\d*\.?\d+", "double": r"-?\d*\.?\d+", "biginteger": r"-?\d+"}


def expression_regex(expr: str) -> str:
    out, i = [], 0
    while i < len(expr):
        c = expr[i]
        if c == "\\" and i + 1 < len(expr):
            out.append(re.escape(expr[i + 1]))
            i += 2
        elif c == "{" and "}" in expr[i:]:
            j = expr.index("}", i)
            out.append(PARAM.get(expr[i + 1:j], r".*"))
            i = j + 1
        elif c == "(" and ")" in expr[i:]:
            j = expr.index(")", i)
            out.append("(?:" + re.escape(expr[i + 1:j]) + ")?")
            i = j + 1
        else:
            out.append(re.escape(c))
            i += 1
    rx = re.sub(r"(\w+)((?:\\?/\w+)+)", lambda m: "(?:" + "|".join(re.split(r"\\?/", m.group(0))) + ")", "".join(out))
    return "^" + rx + "$"


def matches(d: dict, text: str) -> bool:
    try:
        if d["kind"] == "regex" or d["pattern"].startswith("^") or d["pattern"].endswith("$"):
            return re.search(d["pattern"], text) is not None
        return re.match(expression_regex(d["pattern"]), text) is not None
    except (re.error, ValueError):
        return d["pattern"].strip() == text.strip()


SKIP_DIRS = {".git", "node_modules", "dist", "build", "target", "vendor", "test-results", "reports", "tmp", "coverage"}
CODE_EXT = {".ts", ".tsx", ".js", ".mjs", ".cjs", ".java", ".rb"}


def code_files(root: Path):
    for cur, dirs, files in os.walk(root):
        dirs[:] = sorted(d for d in dirs if d not in SKIP_DIRS and not d.startswith("."))
        for f in sorted(files):
            if Path(f).suffix in CODE_EXT and not f.endswith(".d.ts"):
                yield Path(cur) / f


def project_step_defs(root: Path) -> list[dict]:
    out = []
    for p in code_files(root):
        text = p.read_text(errors="ignore")
        for d in step_defs(text, p.suffix):
            d["file"] = p.relative_to(root).as_posix()
            out.append(d)
    return out


def bindings_for(root: Path, feature: str) -> list[dict | None]:
    """The step definition each step of the feature runs (None if no definition matches)."""
    defs = project_step_defs(root)
    return [next((d for d in defs if matches(d, s["text"])), None) for s in steps(feature)]


def rewrite_patterns(root: Path, changes: dict[tuple[str, int], str]) -> dict[str, str]:
    """New text of each file whose step patterns change: {(file, lit_start): new literal source}."""
    out = {}
    for f in sorted({f for f, _ in changes}):
        text = (root / f).read_text()
        for d in sorted((d for d in step_defs(text, Path(f).suffix) if (f, d["lit"][0]) in changes), key=lambda d: -d["lit"][0]):
            text = text[:d["lit"][0]] + changes[(f, d["lit"][0])] + text[d["lit"][1]:]
        out[f] = text
    return out


def hold_out(root: Path, defs: list[dict]) -> dict[str, str]:
    """Files with these step definitions disabled: their pattern can no longer match any step."""
    changes = {}
    for d in defs:
        src = (root / d["file"]).read_text()[d["lit"][0]:d["lit"][1]]
        changes[(d["file"], d["lit"][0])] = (src[0] + "HELD OUT " + src[1:] if d["kind"] == "string" and not src[1:2] == "^"
                                             else src[0] + "^HELD OUT$" + src[0] if d["kind"] == "string" else "/^HELD OUT$/")
    return rewrite_patterns(root, changes)
