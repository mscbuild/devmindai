
import argparse
from pathlib import Path

from .ai import AIClient
from .analyzer import run_task


def main():
    parser = argparse.ArgumentParser(
        prog="devmind",
        description="DevMind AI - Developer Toolkit"
    )

    parser.add_argument(
        "command",
        choices=[
            "analyze", "docs", "tests",
            "architecture", "explain"
        ]
    )

    parser.add_argument(
        "project",
        nargs="?",
        default="."
    )

    parser.add_argument(
        "--input",
        default="",
        help="Additional text, e.g. error traceback"
    )

    parser.add_argument(
        "--output",
        default="",
        help="Save report to a Markdown file"
    )

    args = parser.parse_args()

    try:
        client = AIClient()

        print(f"\nDevMind AI | {args.command}")
        print("Analyzing project...\n")

        result = run_task(
            client,
            args.project,
            args.command,
            args.input
        )

        if args.output:
            Path(args.output).write_text(
                result,
                encoding="utf-8"
            )
            print(f"Report saved: {args.output}")
        else:
            print(result)

    except (ValueError, RuntimeError) as error:
        parser.exit(1, f"Error: {error}\n")


if __name__ == "__main__":
    main()
