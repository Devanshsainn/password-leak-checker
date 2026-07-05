from services.password_checker import (
    calculate_entropy,
    has_repeated_characters,
    has_sequential_characters,
    analyze_password
)


def test_entropy():

    entropy = calculate_entropy("Password@123")

    assert entropy > 0


def test_repeated_characters():

    assert has_repeated_characters("aaaa") is True

    assert has_repeated_characters("abcd") is False


def test_sequential_characters():

    assert has_sequential_characters("abc123") is True

    assert has_sequential_characters("X!8k@P2") is False


def test_password_analysis():

    result = analyze_password("StrongPassword@123")

    assert result["length"] >= 12

    assert result["uppercase"] > 0

    assert result["lowercase"] > 0

    assert result["numbers"] > 0

    assert result["symbols"] > 0

    assert "entropy" in result

    assert isinstance(result["recommendations"], list)

    assert isinstance(result["checks"], list)


def test_common_password():

    result = analyze_password("password")

    assert result["breached"] is True