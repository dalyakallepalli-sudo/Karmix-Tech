from utils.validators import validate_content_request


def test_validate_content_request_accepts_valid_request():
    result = validate_content_request(
        content_type="Blog",
        topic="Learning Python",
        audience="Beginners",
        tone="Informative",
        length="Medium",
        keywords="python, basics",
    )
    assert result["is_valid"] is True


def test_validate_content_request_rejects_empty_topic():
    result = validate_content_request(
        content_type="Blog",
        topic="",
        audience="Beginners",
        tone="Informative",
        length="Medium",
    )
    assert result["is_valid"] is False
    assert "topic" in result["errors"][0].lower()


def test_validate_content_request_rejects_invalid_content_type():
    result = validate_content_request(
        content_type="Unknown",
        topic="AI",
        audience="Students",
        tone="Professional",
        length="Short",
    )
    assert result["is_valid"] is False
    assert "content type" in result["errors"][0].lower()


def test_validate_content_request_rejects_missing_audience():
    result = validate_content_request(
        content_type="Instagram Caption",
        topic="Skincare",
        audience="",
        tone="Friendly",
        length="Short",
    )
    assert result["is_valid"] is False
    assert "audience" in result["errors"][0].lower()


def test_validate_content_request_rejects_invalid_tone():
    result = validate_content_request(
        content_type="Email",
        topic="Project update",
        audience="Manager",
        tone="Crazy",
        length="Short",
    )
    assert result["is_valid"] is False
    assert "tone" in result["errors"][0].lower()
