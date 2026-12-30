"""Unified Formula Lab regression runner (build + verify.py + active sub-lab suites)."""
from concurrent.futures import ThreadPoolExecutor, as_completed
import argparse
import os
from pathlib import Path
import subprocess
import sys
import threading
import time

ROOT = Path(__file__).resolve().parents[1]
SUITES = [
    ("build", [sys.executable, str(ROOT / "scripts/build.py")]),
    ("verify_1", [sys.executable, str(ROOT / "qa/verify.py"), "--shard", "1/3"]),
    ("verify_2", [sys.executable, str(ROOT / "qa/verify.py"), "--shard", "2/3"]),
    ("verify_3", [sys.executable, str(ROOT / "qa/verify.py"), "--shard", "3/3"]),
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
    ("cooling80", [sys.executable, str(ROOT / "qa/cooling80.py")]),
    ("harness81", [sys.executable, str(ROOT / "qa/harness81.py")]),
    ("setup82", [sys.executable, str(ROOT / "qa/setup82.py")]),
    ("gearbox83", [sys.executable, str(ROOT / "qa/gearbox83.py")]),
    ("damper84", [sys.executable, str(ROOT / "qa/damper84.py")]),
    ("costbom85", [sys.executable, str(ROOT / "qa/costbom85.py")]),
    ("safety86", [sys.executable, str(ROOT / "qa/safety86.py")]),
    ("labs88", [sys.executable, str(ROOT / "qa/labs88.py")]),
    ("weldjig89", [sys.executable, str(ROOT / "qa/weldjig89.py")]),
    ("dynoecu90", [sys.executable, str(ROOT / "qa/dynoecu90.py")]),
    ("regen91", [sys.executable, str(ROOT / "qa/regen91.py")]),
    ("judge92", [sys.executable, str(ROOT / "qa/judge92.py")]),
    ("atlas94", [sys.executable, str(ROOT / "qa/atlas94.py")]),
    ("raw_toggle96", [sys.executable, str(ROOT / "qa/raw_toggle96.py")]),
    ("template97", [sys.executable, str(ROOT / "qa/template97.py")]),
    ("collapse_conn98", [sys.executable, str(ROOT / "qa/collapse_conn98.py")]),
    ("vehicle_atlas99", [sys.executable, str(ROOT / "qa/vehicle_atlas99.py")]),
    ("firewall100", [sys.executable, str(ROOT / "qa/firewall100.py")]),
    ("ux_pack101", [sys.executable, str(ROOT / "qa/ux_pack101.py")]),
    ("materials_tl102", [sys.executable, str(ROOT / "qa/materials_tl102.py")]),
    ("frame_order103", [sys.executable, str(ROOT / "qa/frame_order103.py")]),
    ("scrut_anim104", [sys.executable, str(ROOT / "qa/scrut_anim104.py")]),
    ("tt_atlas105", [sys.executable, str(ROOT / "qa/tt_atlas105.py")]),
    ("ev_anim106", [sys.executable, str(ROOT / "qa/ev_anim106.py")]),
    ("cheat_sheet107", [sys.executable, str(ROOT / "qa/cheat_sheet107.py")]),
    ("cv_anim108", [sys.executable, str(ROOT / "qa/cv_anim108.py")]),
    ("scoring_sim109", [sys.executable, str(ROOT / "qa/scoring_sim109.py")]),
    ("vd_anim110", [sys.executable, str(ROOT / "qa/vd_anim110.py")]),
    ("ses_atlas111", [sys.executable, str(ROOT / "qa/ses_atlas111.py")]),
    ("aero_anim112", [sys.executable, str(ROOT / "qa/aero_anim112.py")]),
    ("machining_atlas113", [sys.executable, str(ROOT / "qa/machining_atlas113.py")]),
    ("static_anim114", [sys.executable, str(ROOT / "qa/static_anim114.py")]),
    ("class_diff115", [sys.executable, str(ROOT / "qa/class_diff115.py")]),
    ("role_tracks116", [sys.executable, str(ROOT / "qa/role_tracks116.py")]),
    ("wiring_anim117", [sys.executable, str(ROOT / "qa/wiring_anim117.py")]),
    ("composites_anim118", [sys.executable, str(ROOT / "qa/composites_anim118.py")]),
    ("formula_sheet119", [sys.executable, str(ROOT / "qa/formula_sheet119.py")]),
    ("thermal_anim120", [sys.executable, str(ROOT / "qa/thermal_anim120.py")]),
    ("fatigue_atlas121", [sys.executable, str(ROOT / "qa/fatigue_atlas121.py")]),
    ("suspension_anim122", [sys.executable, str(ROOT / "qa/suspension_anim122.py")]),
    ("drivetrain_anim123", [sys.executable, str(ROOT / "qa/drivetrain_anim123.py")]),
    ("testing_atlas124", [sys.executable, str(ROOT / "qa/testing_atlas124.py")]),
    ("ergo_anim125", [sys.executable, str(ROOT / "qa/ergo_anim125.py")]),
    ("glossary126", [sys.executable, str(ROOT / "qa/glossary126.py")]),
    ("brake_anim127", [sys.executable, str(ROOT / "qa/brake_anim127.py")]),
    ("scrut_checklist128", [sys.executable, str(ROOT / "qa/scrut_checklist128.py")]),
    ("fsac_anim129", [sys.executable, str(ROOT / "qa/fsac_anim129.py")]),
    ("weld_anim130", [sys.executable, str(ROOT / "qa/weld_anim130.py")]),
    ("cost_atlas131", [sys.executable, str(ROOT / "qa/cost_atlas131.py")]),
    ("tire_anim132", [sys.executable, str(ROOT / "qa/tire_anim132.py")]),
    ("power_atlas133", [sys.executable, str(ROOT / "qa/power_atlas133.py")]),
    ("ecu_anim134", [sys.executable, str(ROOT / "qa/ecu_anim134.py")]),
    ("design_atlas135", [sys.executable, str(ROOT / "qa/design_atlas135.py")]),
    ("lap_sim136", [sys.executable, str(ROOT / "qa/lap_sim136.py")]),
    ("aero_atlas137", [sys.executable, str(ROOT / "qa/aero_atlas137.py")]),
    ("damper_anim138", [sys.executable, str(ROOT / "qa/damper_anim138.py")]),
    ("mech_rules139", [sys.executable, str(ROOT / "qa/mech_rules139.py")]),
    ("chassis_diagrams76", [sys.executable, str(ROOT / "qa/chassis_diagrams76.py")]),
    ("exam52", [sys.executable, str(ROOT / "qa/exam52.py")]),
    ("exam_rush77", [sys.executable, str(ROOT / "qa/exam_rush77.py")]),
    ("hub56", [sys.executable, str(ROOT / "qa/hub56.py")]),
    ("study59", [sys.executable, str(ROOT / "qa/study59.py")]),
    ("spechub67", [sys.executable, str(ROOT / "qa/spechub67.py")]),
]


def default_jobs() -> int:
    env = os.environ.get("QA_JOBS")
    if env:
        return max(1, int(env))
    return min(6, max(2, os.cpu_count() or 4))


def run_suite(name: str, cmd: list[str], capture: bool) -> tuple[str, int, float, str]:
    t0 = time.monotonic()
    if capture:
        res = subprocess.run(
            cmd,
            cwd=str(ROOT),
            stdout=subprocess.PIPE,
            stderr=subprocess.STDOUT,
            text=True,
            encoding="utf-8",
            errors="replace",
        )
        out = res.stdout or ""
    else:
        res = subprocess.run(cmd, cwd=str(ROOT))
        out = ""
    return name, res.returncode, time.monotonic() - t0, out


def parse_args(argv: list[str]) -> argparse.Namespace:
    parser = argparse.ArgumentParser(description="Run Formula Lab QA suites.")
    parser.add_argument("--jobs", type=int, default=default_jobs(),
                        help="Parallel worker count for read-only suites.")
    parser.add_argument("--serial", action="store_true",
                        help="Run all selected suites serially (jobs=1).")
    parser.add_argument("suites", nargs="*", help="Optional subset of suite names.")
    return parser.parse_args(argv)


def main(argv: list[str] | None = None) -> int:
    args = parse_args(sys.argv[1:] if argv is None else argv)
    jobs = 1 if args.serial else max(1, args.jobs)
    only = set(args.suites)
    selected = [(name, cmd) for name, cmd in SUITES if not only or name in only]
    if not selected:
        print("No matching suites selected.", flush=True)
        return 1

    wall_start = time.monotonic()
    sum_time = 0.0
    print_lock = threading.Lock()

    build_suites = [s for s in selected if s[0] == "build"]
    other_suites = [s for s in selected if s[0] != "build"]
    # Submit verification shards first to overlap them with independent sub-lab checks.
    other_suites.sort(key=lambda item: (0 if item[0].startswith("verify") else 1))

    for name, cmd in build_suites:
        print(f"=== [{name}] START ===", flush=True)
        _, rc, dt, _ = run_suite(name, cmd, capture=False)
        sum_time += dt
        if rc != 0:
            print(f"=== [{name}] FAIL (exit {rc}, {dt:.1f}s) ===", flush=True)
            return rc
        print(f"=== [{name}] PASS ({dt:.1f}s) ===", flush=True)

    if jobs == 1 or len(other_suites) <= 1:
        for name, cmd in other_suites:
            print(f"=== [{name}] START ===", flush=True)
            _, rc, dt, _ = run_suite(name, cmd, capture=False)
            sum_time += dt
            if rc != 0:
                print(f"=== [{name}] FAIL (exit {rc}, {dt:.1f}s) ===", flush=True)
                return rc
            print(f"=== [{name}] PASS ({dt:.1f}s) ===", flush=True)
    else:
        failed: list[tuple[str, int, float]] = []
        with ThreadPoolExecutor(max_workers=jobs) as pool:
            futures = {
                pool.submit(run_suite, name, cmd, True): name
                for name, cmd in other_suites
            }
            for future in as_completed(futures):
                if future.cancelled():
                    continue
                name, rc, dt, out = future.result()
                sum_time += dt
                with print_lock:
                    print(f"=== [{name}] START ===", flush=True)
                    if out:
                        print(out, end="" if out.endswith("\n") else "\n", flush=True)
                    if rc != 0:
                        print(f"=== [{name}] FAIL (exit {rc}, {dt:.1f}s) ===", flush=True)
                        failed.append((name, rc, dt))
                        for pending in futures:
                            if not pending.done():
                                pending.cancel()
                    else:
                        print(f"=== [{name}] PASS ({dt:.1f}s) ===", flush=True)
        if failed:
            names = ", ".join(f"{n}(exit {rc})" for n, rc, _ in failed)
            print(f"FAILED SUITES: {names}", flush=True)
            return failed[0][1] or 1

    wall = time.monotonic() - wall_start
    speedup = (sum_time / wall) if wall > 0 else 1.0
    print(f"ALL SUITES PASSED (wall {wall:.1f}s, sum {sum_time:.1f}s, {speedup:.1f}x, jobs={jobs})")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
