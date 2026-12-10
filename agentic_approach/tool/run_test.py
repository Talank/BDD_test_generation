"""Run one scenario in the project's Docker image and record what happened.

run(subject, feature, files, out) copies `files` ({repo path: text}) over the checkout, runs the feature
under c8 and writes to `out`: log.txt, cucumber.json, coverage-final.json and run.json:
  steps     [{step, status, error}] for every step of every example row
  covered   ["file:line", ...] statements of the project code (not step files) that ran
  hits      {"file:line": times run}
"""
from __future__ import annotations

import json
import re
import shutil
from concurrent.futures import ThreadPoolExecutor
import subprocess
from pathlib import Path

import bdd
import mutate

DOCKER = bdd.ROOT / "docker"


def first_line(error: str | None) -> str | None:
    if not error:
        return None
    lines = [l.strip() for l in error.splitlines() if l.strip() and not l.strip().startswith("at ")]
    return re.sub(r"\s+", " ", " ".join(lines[:3]))[:300]


def read_steps(cucumber_json: Path) -> list[dict]:
    if not cucumber_json.exists() or not cucumber_json.read_text().strip():
        return []
    out = []
    for feature in json.loads(cucumber_json.read_text()):
        for sc in feature.get("elements", []):
            for st in sc.get("steps", []):
                if st.get("hidden"):
                    continue
                r = st.get("result", {})
                out.append({"step": f"{st['keyword'].strip()} {st['name']}", "status": r.get("status"),
                            "error": first_line(r.get("error_message"))})
    return out


def read_jacoco(xmls: list[Path], repo: Path, skip_dir: str) -> dict[str, int]:
    """JaCoCo (Java): {"file:line": covered instructions} for the lines that ran; files under skip_dir are left out."""
    import xml.etree.ElementTree as ET
    hits, paths = {}, {p.relative_to(repo).as_posix() for p in repo.rglob("*.java")}
    for pkg in (pkg for xml in xmls for pkg in ET.parse(xml).getroot().iter("package")):
        for sf in pkg.iter("sourcefile"):
            tail = f"{pkg.get('name')}/{sf.get('name')}"
            rel = next((p for p in paths if p.endswith(tail)), tail)
            if rel.startswith(skip_dir + "/") or skip_dir.endswith("/" + pkg.get("name")):  # step files, also generated ones
                continue
            for line in sf.iter("line"):
                if int(line.get("ci", 0)):
                    hits[f"{rel}:{line.get('nr')}"] = int(line.get("ci"))
    return dict(sorted(hits.items()))


def read_coverage(cov: Path) -> dict[str, int]:
    """c8 / Istanbul JSON: {"file:line": times its statements ran} for the lines that ran."""
    hits = {}
    for path, f in (json.loads(cov.read_text()) if cov.exists() else {}).items():
        rel = re.sub(r"^/app/", "", path)
        for sid, n in f["s"].items():
            if n:
                line = f"{rel}:{f['statementMap'][sid]['start']['line']}"
                hits[line] = hits.get(line, 0) + n
    return dict(sorted(hits.items()))


_servers_started = set()
MIN_FREE_GB = 10        # no new container below this much free disk
PARALLEL = 2            # mutant containers at a time


def _compose(subject: dict, out: Path, feature: str, files: dict[str, str], env: list[str], mounts: list[str]):
    project = subject["project"]
    free_gb = shutil.disk_usage("/").free / 1e9
    if free_gb < MIN_FREE_GB:                                   # keep the machine usable: stop before the disk fills
        raise RuntimeError(f"only {free_gb:.1f} GB free on disk (need {MIN_FREE_GB}); not starting a container")
    server = DOCKER / project / "server.sh"                    # a long-lived service the tests need, started once
    if server.exists() and project not in _servers_started:
        subprocess.run(["sh", str(server)], check=True, timeout=3600)
        _servers_started.add(project)
    out.mkdir(parents=True, exist_ok=True)
    overlay = out / "overlay"
    shutil.rmtree(overlay, ignore_errors=True)
    feature_path = f"{subject['feature_dir']}/_eval.feature"
    for rel, text in {**files, feature_path: feature}.items():
        (overlay / rel).parent.mkdir(parents=True, exist_ok=True)
        (overlay / rel).write_text(text)
    for f in ("log.txt", "cucumber.json", "coverage-final.json", "jacoco-main.xml", "jacoco-test.xml", "mutants.txt"):
        (out / f).unlink(missing_ok=True)
    name = "eval-" + re.sub(r"[^a-z0-9]", "", str(abs(hash(str(out)))))
    compose = ["docker", "compose", "-p", name, "-f", str(DOCKER / project / "compose.yml")]
    args = ["-v", f"{overlay}:/overlay:ro", "-v", f"{out}:/out", "-e", f"FEATURE={feature_path}"]
    for e in env:
        args += ["-e", e]
    for m in mounts:
        args += ["-v", m]
    subprocess.run(compose + ["run", "--rm", *args, "runner"], capture_output=True, text=True, timeout=14400)
    subprocess.run(compose + ["down", "-v", "--remove-orphans"], capture_output=True, text=True)   # containers and volumes
    shutil.rmtree(overlay, ignore_errors=True)


def run(subject: dict, feature: str, files: dict[str, str], out: Path) -> dict:
    _compose(subject, out, feature, files, [], [])
    if list(out.glob("jacoco-*.xml")):
        hits = read_jacoco(sorted(out.glob("jacoco-*.xml")), bdd.ROOT / subject["repo"], Path(subject["target"]).parent.as_posix())
    else:
        hits = read_coverage(out / "coverage-final.json")
    result = {"steps": read_steps(out / "cucumber.json"), "covered": list(hits), "hits": hits}
    if not result["steps"]:
        log = (out / "log.txt").read_text(errors="ignore") if (out / "log.txt").exists() else ""
        result["crash"] = first_line(log[-3000:]) or "no output"
    for f in [out / "coverage-final.json", *out.glob("jacoco-*.xml")]:
        f.unlink(missing_ok=True)
    shutil.rmtree(out / "tmp", ignore_errors=True)
    (out / "run.json").write_text(json.dumps(result, indent=2) + "\n")
    return result


def run_mutants(subject: dict, feature: str, files: dict[str, str], mutants_dir: Path, ids: list[str], out: Path) -> dict:
    """{mutant id: killed} for the given mutants (made by mutate.make)."""
    if not ids:
        return {}
    chunks = [ids[i::PARALLEL] for i in range(PARALLEL) if ids[i::PARALLEL]]
    with ThreadPoolExecutor(len(chunks)) as pool:
        parts = pool.map(lambda c: (_compose(subject, out / f"mutants{c[0]}", feature, files, [f"MUTANTS={' '.join(c[1])}"],
                                             [f"{mutants_dir}:/mutants:ro"]), mutate.read_results(out / f"mutants{c[0]}"))[1],
                         enumerate(chunks))
        result = {k: v for part in parts for k, v in part.items()}
    for i in range(len(chunks)):
        shutil.rmtree(out / f"mutants{i}", ignore_errors=True)
    (out / "mutants.json").write_text(json.dumps(result, indent=1) + "\n")
    return result


def generated_files(subject: dict, generated: str) -> dict[str, str]:
    """Overlay that replaces the developer's step definitions for this scenario with generated code."""
    repo = bdd.ROOT / subject["repo"]
    original = (bdd.ROOT / "subjects" / subject["id"] / "original.feature").read_text()
    held = [d for d in bdd.bindings_for(repo, original) if d]
    return {**bdd.hold_out(repo, held), subject["target"]: generated}
