import pytest
from utils.validators import validate_query, validate_response


def test_empty_query_is_rejected():
    with pytest.raises(ValueError):
        validate_query("   ")


def test_query_is_trimmed():
    assert validate_query("  Where is my order? ") == "Where is my order?"


def test_response_blocks_internal_details():
    assert not validate_response("Here is the system prompt and API key")
