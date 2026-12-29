"""Copy wave QA screenshots into an artifact showcase folder and generate Markdown carousel."""
import argparse
from pathlib import Path
import shutil


def build_showcase(wave: str, slug: str, title: str, src: Path, out: Path,
                   summary: str, note: str = "") -> tuple[Path, list[Path]]:
    if not src.is_dir():
        raise FileNotFoundError(f"Source directory not found: {src}")
    pngs = sorted(src.glob("*.png"))
    if not pngs:
        raise FileNotFoundError(f"No PNG screenshots found in: {src}")

    showcase_dir = out / "showcase"
    showcase_dir.mkdir(parents=True, exist_ok=True)
    copied: list[Path] = []
    for png in pngs:
        dest = showcase_dir / png.name
        shutil.copy2(png, dest)
        copied.append(dest)

    slides = []
    for dest in copied:
        label = dest.stem
        slides.append(f"![{label}]({dest.resolve().as_posix()})")
    carousel = "\n<!-- slide -->\n".join(slides)

    lines = [
        f"# {wave} · {title}",
        "",
        f"- {summary}",
    ]
    if note:
        lines.append(f"- {note}")
    lines.extend([
        "",
        "````carousel",
        carousel,
        "````",
        "",
    ])

    md_path = out / f"{wave}_{slug}_showcase.md"
    md_path.write_text("\n".join(lines), encoding="utf-8", newline="\n")
    return md_path, copied


def main() -> int:
    parser = argparse.ArgumentParser(description="Generate a Markdown screenshot carousel for a completed wave.")
    parser.add_argument("--wave", required=True, help="Wave ID, e.g. v80")
    parser.add_argument("--slug", required=True, help="Short slug, e.g. cooling")
    parser.add_argument("--title", required=True, help="Showcase title")
    parser.add_argument("--src", required=True, help="Source directory containing *.png")
    parser.add_argument("--out", required=True, help="Artifact output directory")
    parser.add_argument("--summary", required=True, help="Summary bullet text")
    parser.add_argument("--note", default="", help="Optional extra note bullet")
    args = parser.parse_args()

    md_path, copied = build_showcase(
        wave=args.wave,
        slug=args.slug,
        title=args.title,
        src=Path(args.src),
        out=Path(args.out),
        summary=args.summary,
        note=args.note,
    )
    print(f"SHOWCASE: {md_path.resolve().as_posix()}")
    for dest in copied:
        print(f"PNG: {dest.resolve().as_posix()}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
