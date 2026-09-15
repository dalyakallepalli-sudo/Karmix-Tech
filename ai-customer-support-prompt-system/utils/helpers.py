"""Formatting helpers shared by the interface and services."""
import json
from pathlib import Path


def load_json(path: Path):
    with path.open(encoding="utf-8") as file:
        return json.load(file)


def compact_json(value) -> str:
    return json.dumps(value, ensure_ascii=True, indent=2)
