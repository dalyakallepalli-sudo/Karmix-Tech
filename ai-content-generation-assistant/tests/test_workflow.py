from services.content_workflow import run_content_workflow


def test_run_content_workflow_validates_inputs():
    result = run_content_workflow(
        content_type="Blog",
        topic="",
        audience="Beginners",
        tone="Informative",
        length="Medium",
    )
    assert result["success"] is False
    assert "error" in result


def test_run_content_workflow_uses_fallback_when_missing_api_key(monkeypatch):
    monkeypatch.delenv("GEMINI_API_KEY", raising=False)
    result = run_content_workflow(
        content_type="Blog",
        topic="How to learn Python",
        audience="Beginners",
        tone="Informative",
        length="Medium",
        keywords="python, basics",
    )
    assert result["success"] is True
    assert result["fallback_used"] is True
    assert "Python" in result["content"]


def test_run_content_workflow_handles_unknown_content_type():
    result = run_content_workflow(
        content_type="Mystery",
        topic="AI",
        audience="Students",
        tone="Professional",
        length="Short",
    )
    assert result["success"] is False
    assert "invalid" in result["error"].lower()
