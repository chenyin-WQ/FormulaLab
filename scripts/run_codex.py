"""UTF-8 safe launcher for Codex CLI (gpt-6.3-astra, configurable reasoning effort)."""
from pathlib import Path
import argparse
import subprocess
import sys

ROOT = Path(r"D:\gpt工作区\科普视频\FormulaLab")
CODEX_EXE = r"C:\Users\dow\AppData\Local\Programs\OpenAI\Codex\bin\codex.exe"


def main() -> int:
    parser = argparse.ArgumentParser(description="Invoke Codex CLI with UTF-8 spec input.")
    parser.add_argument("--spec", default="CODEX_DESIGN_SPEC.md", help="Spec markdown path (relative to FormulaLab or absolute).")
    parser.add_argument("--effort", default="high", choices=["low", "medium", "high"], help="Model reasoning effort.")
    parser.add_argument("--log", default=r"work\codex_run.log", help="Log file path.")
    parser.add_argument("--out", default=r"work\codex_last_message.md", help="Output last-message path.")
    args = parser.parse_args()

    spec = Path(args.spec) if Path(args.spec).is_absolute() else ROOT / args.spec
    log = Path(args.log) if Path(args.log).is_absolute() else ROOT / args.log
    last = Path(args.out) if Path(args.out).is_absolute() else ROOT / args.out

    log.parent.mkdir(parents=True, exist_ok=True)
    last.parent.mkdir(parents=True, exist_ok=True)
    prompt_bytes = spec.read_bytes()

    cmd = [
        CODEX_EXE,
        "exec",
        "-m", "gpt-6.3-astra",
        "-c", f'model_reasoning_effort="{args.effort}"',
        "-s", "workspace-write",
        "--skip-git-repo-check",
        "--ephemeral",
        "-C", str(ROOT),
        "-o", str(last),
        "-",
    ]

    with log.open("wb") as log_file:
        log_file.write(f"=== Starting Codex CLI: {' '.join(cmd)} ===\nSpec: {spec}\n".encode("utf-8"))
        log_file.flush()
        proc = subprocess.Popen(
            cmd,
            stdin=subprocess.PIPE,
            stdout=subprocess.PIPE,
            stderr=subprocess.STDOUT,
            cwd=str(ROOT),
        )
        assert proc.stdin is not None and proc.stdout is not None
        proc.stdin.write(prompt_bytes)
        proc.stdin.close()

        for line in proc.stdout:
            log_file.write(line)
            log_file.flush()
            try:
                sys.stdout.buffer.write(line)
                sys.stdout.buffer.flush()
            except Exception:
                pass

        rc = proc.wait()
        log_file.write(f"\n=== Codex CLI exited with code {rc} ===\n".encode("utf-8"))
        return rc


if __name__ == "__main__":
    raise SystemExit(main())
