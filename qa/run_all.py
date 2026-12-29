"""Unified Formula Lab regression runner (build + verify.py + active sub-lab suites)."""
from pathlib import Path
import subprocess
import sys
import time

ROOT = Path(__file__).resolve().parents[1]
SUITES = [
    ("build", [sys.executable, str(ROOT / "scripts/build.py")]),
    ("verify", [sys.executable, str(ROOT / "qa/verify.py")]),
    ("layout39", [sys.executable, str(ROOT / "qa/layout39.py")]),
    ("wheel40", [sys.executable, str(ROOT / "qa/wheel40.py")]),
    ("handoff41", [sys.executable, str(ROOT / "qa/handoff41.py")]),
    ("suspension45", [sys.executable, str(ROOT / "qa/suspension45.py")]),
    ("roll46", [sys.executable, str(ROOT / "qa/roll46.py")]),
    ("review47", [sys.executable, str(ROOT / "qa/review47.py")]),
    ("partflow50", [sys.executable, str(ROOT / "qa/partflow50.py")]),
    ("evpack51", [sys.executable, str(ROOT / "qa/evpack51.py")]),
    ("aero53", [sys.executable, str(ROOT / "qa/aero53.py")]),
    ("brake54", [sys.executable, str(ROOT / "qa/brake54.py")]),
    ("powertrain55", [sys.executable, str(ROOT / "qa/powertrain55.py")]),
    ("testing57", [sys.executable, str(ROOT / "qa/testing57.py")]),
    ("static58", [sys.executable, str(ROOT / "qa/static58.py")]),
    ("composites60", [sys.executable, str(ROOT / "qa/composites60.py")]),
    ("electronics61", [sys.executable, str(ROOT / "qa/electronics61.py")]),
    ("scrut62", [sys.executable, str(ROOT / "qa/scrut62.py")]),
    ("workshop63", [sys.executable, str(ROOT / "qa/workshop63.py")]),
    ("autonomous64", [sys.executable, str(ROOT / "qa/autonomous64.py")]),
    ("steering65", [sys.executable, str(ROOT / "qa/steering65.py")]),
    ("iad66", [sys.executable, str(ROOT / "qa/iad66.py")]),
    ("ergo68", [sys.executable, str(ROOT / "qa/ergo68.py")]),
    ("tire69", [sys.executable, str(ROOT / "qa/tire69.py")]),
    ("telemetry70", [sys.executable, str(ROOT / "qa/telemetry70.py")]),
    ("drivetrain71", [sys.executable, str(ROOT / "qa/drivetrain71.py")]),
    ("stiffness72", [sys.executable, str(ROOT / "qa/stiffness72.py")]),
    ("pitops73", [sys.executable, str(ROOT / "qa/pitops73.py")]),
    ("mastery74", [sys.executable, str(ROOT / "qa/mastery74.py")]),
    ("thermal75", [sys.executable, str(ROOT / "qa/thermal75.py")]),
    ("intake78", [sys.executable, str(ROOT / "qa/intake78.py")]),
    ("weight79", [sys.executable, str(ROOT / "qa/weight79.py")]),
    ("chassis_diagrams76", [sys.executable, str(ROOT / "qa/chassis_diagrams76.py")]),
    ("exam52", [sys.executable, str(ROOT / "qa/exam52.py")]),
    ("exam_rush77", [sys.executable, str(ROOT / "qa/exam_rush77.py")]),
    ("hub56", [sys.executable, str(ROOT / "qa/hub56.py")]),
    ("study59", [sys.executable, str(ROOT / "qa/study59.py")]),
    ("spechub67", [sys.executable, str(ROOT / "qa/spechub67.py")]),
]


def main():
    only = set(sys.argv[1:])
    total = 0.0
    for name, cmd in SUITES:
        if only and name not in only:
            continue
        t0 = time.monotonic()
        print(f"=== [{name}] START ===", flush=True)
        res = subprocess.run(cmd, cwd=str(ROOT))
        dt = time.monotonic() - t0
        total += dt
        if res.returncode != 0:
            print(f"=== [{name}] FAIL (exit {res.returncode}, {dt:.1f}s) ===", flush=True)
            return res.returncode
        print(f"=== [{name}] PASS ({dt:.1f}s) ===", flush=True)
    print(f"ALL SUITES PASSED ({total:.1f}s)")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
