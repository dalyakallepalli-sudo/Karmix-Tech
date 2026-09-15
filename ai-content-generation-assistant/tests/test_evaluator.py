from services.evaluator import evaluate_content


def test_evaluate_content_returns_scores_and_overall():
    text = "This is a clear and professional blog post about learning Python. It includes an engaging introduction and helpful tips."
    result = evaluate_content("Blog", text, "Beginners", "Informative")
    assert result["overall_score"] >= 1
    assert result["overall_score"] <= 10
    assert "scores" in result
    assert "summary" in result
    assert "warning" in result


def test_evaluate_content_handles_short_text():
    result = evaluate_content("Instagram Caption", "Short text", "Teens", "Friendly")
    assert result["overall_score"] >= 1
    assert result["overall_score"] <= 10
