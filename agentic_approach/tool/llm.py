"""One prompt in, one answer out, with Claude Opus 5.5.

LLM_BACKEND=cli (default): the `claude` CLI on this machine's login, with no tools, no CLAUDE.md and
no session, run from an empty folder. LLM_BACKEND=api: the Anthropic Messages API with ANTHROPIC_API_KEY.
Every call is saved as JSON next to the answer (prompt, answer, cost, seconds)."""
from __future__ import annotations

import json
import os
import re
import subprocess
import tempfile
import time
from pathlib import Path

MODEL = "claude-opus-5-5"
SYSTEM = "You are an expert software engineer. Follow the user's instructions exactly."


def _cli(prompt: str) -> dict:
    env = {k: v for k, v in os.environ.items() if k != "ANTHROPIC_API_KEY"}
    env.update(CLAUDE_CODE_DISABLE_CLAUDE_MDS="1", CLAUDE_CODE_DISABLE_AUTO_MEMORY="1")
    cmd = ["claude", "-p", "--model", MODEL, "--effort", "high", "--tools", "", "--system-prompt", SYSTEM,
           "--setting-sources", "", "--strict-mcp-config", "--disable-slash-commands", "--no-session-persistence",
           "--output-format", "json"]
    with tempfile.TemporaryDirectory() as empty:
        r = subprocess.run(cmd, input=prompt, capture_output=True, text=True, cwd=empty, env=env, timeout=1800)
    out = json.loads(r.stdout) if r.stdout.strip().startswith("{") else {"result": "", "is_error": True}
    if out.get("is_error"):                       # e.g. a usage limit: fail, so nothing wrong is cached
        raise RuntimeError(f"claude CLI error: {str(out.get('result'))[:200]} {r.stderr[-300:]}")
    return {"answer": out.get("result", ""), "error": None,
            "cost_usd": out.get("total_cost_usd"), "usage": out.get("usage")}


def _api(prompt: str) -> dict:
    import anthropic
    client = anthropic.Anthropic()
    with client.messages.stream(model=MODEL, max_tokens=32000, system=SYSTEM,     # streamed: long answers time out
                                messages=[{"role": "user", "content": prompt}]) as stream:
        msg = stream.get_final_message()
    text = "".join(b.text for b in msg.content if b.type == "text")
    return {"answer": text, "error": None, "usage": msg.usage.model_dump()}


def ask(prompt: str, record: Path) -> str:
    """The answer to the prompt; the call is saved in `record` (and reused if it already succeeded)."""
    if record.exists():
        saved = json.loads(record.read_text())
        if saved.get("answer") and saved.get("prompt") == prompt:
            return saved["answer"]
    backend = os.environ.get("LLM_BACKEND", "cli")
    for attempt in range(3):
        t = time.time()
        r = (_api if backend == "api" else _cli)(prompt)
        r.update(prompt=prompt, model=MODEL, backend=backend, seconds=round(time.time() - t, 1))
        record.parent.mkdir(parents=True, exist_ok=True)
        record.write_text(json.dumps(r, indent=2) + "\n")
        if r["answer"] and not r["error"]:
            return r["answer"]
    raise RuntimeError(f"LLM call failed 3 times, see {record}")


def code_block(answer: str, langs=("typescript", "ts", "javascript", "js", "java", "ruby", "rb", "")) -> str:
    """The longest fenced code block in one of the given languages."""
    blocks = [b for lang, b in re.findall(r"```([\w-]*)[^\n]*\n(.*?)```", answer, re.S) if lang.lower() in langs]
    return max(blocks, key=len).rstrip() + "\n" if blocks else ""
