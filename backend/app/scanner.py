from pathlib import Path

IGNORED = {
    ".git", ".venv", "venv", "__pycache__",
    "node_modules", "dist", "build",
    ".next", "coverage", ".idea", ".vscode"
}

EXTENSIONS = {
    ".py", ".js", ".jsx", ".ts", ".tsx",
    ".go", ".rs", ".java", ".cpp", ".c",
    ".h", ".css", ".html", ".json", ".yaml",
    ".yml", ".toml", ".md", ".sql", ".sh"
}

MAX_FILE_SIZE = 100_000


def scan_project(root: str, max_files: int = 500):
    base = Path(root).resolve()

    if not base.is_dir():
        raise ValueError("Project directory not found")

    result = []

    for path in base.rglob("*"):
        if len(result) >= max_files:
            break

        if not path.is_file():
            continue

        relative = path.relative_to(base)

        if any(part in IGNORED for part in relative.parts):
            continue

        if path.suffix.lower() not in EXTENSIONS:
            continue

        try:
            if path.is_symlink() or path.stat().st_size > MAX_FILE_SIZE:
                continue

            content = path.read_text(
                encoding="utf-8",
                errors="replace"
            )

            result.append({
                "path": relative.as_posix(),
                "content": content
            })

        except OSError:
            continue

    return result
