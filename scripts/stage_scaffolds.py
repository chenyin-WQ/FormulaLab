"""Copy pre-built zero-read *.meta2d.js machine scaffolds into frontend/components/machines/."""
import shutil
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
SRC = ROOT / "scripts" / "scaffolds"
DST = ROOT / "frontend" / "components" / "machines"


def main():
    DST.mkdir(parents=True, exist_ok=True)
    for src in sorted(SRC.glob("*.meta2d.js")):
        dst = DST / src.name
        shutil.copy2(src, dst)
        print(f"Staged {dst.relative_to(ROOT)} ({dst.stat().st_size:,} bytes)")


if __name__ == "__main__":
    main()
