from services.scoring import calculate_score, get_risk


def test_strong_password():
    score = calculate_score("Password123!", False)
    assert score == 100


def test_weak_password():
    score = calculate_score("abc", False)
    assert score < 50


def test_breached_password():
    score = calculate_score("Password123!", True)
    assert score == 60


def test_low_risk():
    assert get_risk(90) == "Low"


def test_medium_risk():
    assert get_risk(60) == "Medium"


def test_high_risk():
    assert get_risk(20) == "High"