"""Compare generated step definitions with the developer's: by running them and by their code.

  run log    do the same steps pass/fail, with the same error, as with the developer's step definitions?
  coverage   Jaccard of the project statements that ran (step files excluded)
  cosine     lexical (code tokens) and UniXcoder embedding cosine of the step-definition code
  mutants    of the small code changes (mutate.py) that make the developer's test fail, how many make the generated
             one fail too (run only when the generated test passes)
A generated test MATCHES the developer's when its run log, its coverage and the mutants it kills are the same.
"""
from __future__ import annotations

import math
import os
import re
from collections import Counter

import bdd

os.environ.setdefault("HF_HOME", str(bdd.ROOT / ".cache" / "huggingface"))
os.environ.setdefault("HF_HUB_OFFLINE", "1")
os.environ.setdefault("TOKENIZERS_PARALLELISM", "false")
_model = None


def _defs_text(code: str, ext: str = ".ts") -> str:
    defs = bdd.step_defs(code, ext)
    return "\n\n".join(bdd.blank_comments(d["code"]) for d in defs) if defs else bdd.blank_comments(code)


def _tokens(text: str) -> Counter:
    words = re.findall(r"[A-Za-z]+|\d+", text)
    return Counter(t.lower() for w in words for t in re.findall(r"[A-Z]+(?![a-z])|[A-Z]?[a-z]+|\d+", w))


def lexical_cosine(a: str, b: str, ext: str = ".ts") -> float:
    ca, cb = _tokens(_defs_text(a, ext)), _tokens(_defs_text(b, ext))
    dot = sum(ca[t] * cb[t] for t in ca)
    n = math.sqrt(sum(v * v for v in ca.values())) * math.sqrt(sum(v * v for v in cb.values()))
    return round(dot / n, 4) if n else 0.0


def embedding_cosine(a: str, b: str, ext: str = ".ts") -> float:
    global _model
    import numpy as np
    from sentence_transformers import SentenceTransformer
    _model = _model or SentenceTransformer("microsoft/unixcoder-base")

    def embed(text: str):
        ids = _model.tokenizer(text, add_special_tokens=False)["input_ids"]
        vecs = _model.encode([_model.tokenizer.decode(ids[i:i + 500]) for i in range(0, max(len(ids), 1), 500)],
                             normalize_embeddings=True)
        v = np.mean(vecs, axis=0)
        return v / np.linalg.norm(v)

    return round(float(np.dot(embed(_defs_text(a, ext)), embed(_defs_text(b, ext)))), 4)


def run_log(run: dict) -> list:
    return [(s["status"], s["error"]) for s in run["steps"]] or [("crash", run.get("crash"))]


def compare(gen_code: str, dev_code: str, gen_run: dict | None, dev_run: dict | None,
            gen_kills: dict | None = None, dev_kills: dict | None = None, ext: str = ".ts") -> dict:
    out = {"lexical_cosine": lexical_cosine(gen_code, dev_code, ext), "embedding_cosine": embedding_cosine(gen_code, dev_code, ext)}
    if gen_run and dev_run:
        g, d = set(gen_run["covered"]), set(dev_run["covered"])
        out.update(
            passed=f"{sum(s['status'] == 'passed' for s in gen_run['steps'])}/{len(dev_run['steps'])}",
            run_log_same=run_log(gen_run) == run_log(dev_run),
            first_difference=next((f"step {i + 1}: {x} vs developer {y}" for i, (x, y) in
                                   enumerate(zip(run_log(gen_run), run_log(dev_run))) if x != y), None),
            coverage_jaccard=round(len(g & d) / len(g | d), 4) if g | d else 1.0,
            coverage_only_developer=len(d - g), coverage_only_generated=len(g - d))
        if dev_kills is not None:
            dk = {m for m, killed in dev_kills.items() if killed}
            gk = {m for m, killed in (gen_kills or {}).items() if killed}
            out["mutants_killed"] = f"{len(gk & dk)}/{len(dk)}" + (f" +{len(gk - dk)}" if gk - dk else "") if gen_kills else "not run"
            out["mutants_same"] = gen_kills is not None and gk == dk
            out["mutants_missed"] = sorted(dk - gk) if gen_kills is not None else None
        out["match"] = out["run_log_same"] and out["coverage_jaccard"] == 1.0 and out.get("mutants_same", True)
    return out
