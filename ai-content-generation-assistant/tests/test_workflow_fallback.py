from services.content_workflow import run_content_workflow


def test_run_content_workflow_supports_fallback_and_content(monkeypatch):
    monkeypatch.delenv("GEMINI_API_KEY", raising=False)
    result = run_content_workflow(
        content_type="Instagram Caption",
        topic="Morning wellness routine",
        audience="Young adults",
        tone="Friendly",
        length="Short",
        keywords="wellness, routine, calm",
        additional_instructions="Be warm and motivating",
    )

    assert result["success"] is True
    assert result["fallback_used"] is True
    assert "Caption" in result["content"] or "habit" in result["content"].lower()
