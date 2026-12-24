
from devmind.scanner import scan_project


def test_scanner_reads_python_files(tmp_path):
    source = tmp_path / "main.py"
    source.write_text("print('hello')", encoding="utf-8")

    files = scan_project(str(tmp_path))

    assert len(files) == 1
    assert files[0]["path"] == "main.py"
    assert "hello" in files[0]["content"]


def test_scanner_ignores_venv(tmp_path):
    folder = tmp_path / ".venv"
    folder.mkdir()

    (folder / "hidden.py").write_text(
        "secret = True",
        encoding="utf-8"
    )

    files = scan_project(str(tmp_path))

    assert files == []
