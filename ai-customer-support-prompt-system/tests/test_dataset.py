import json
from pathlib import Path
from services.prompt_workflow import classify_intent


def test_prompt_dataset_has_fifteen_cases():
    cases = json.loads((Path(__file__).parent / "query_dataset.json").read_text(encoding="utf-8"))
    assert len(cases) >= 15
    assert sum(classify_intent(query) == expected for query, expected in cases) >= 13
