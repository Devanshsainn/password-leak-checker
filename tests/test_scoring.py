from services.password_checker import analyze_password
from services.scoring import generate_score


def test_generate_score():

    analysis = analyze_password("StrongPassword@123")

    report = generate_score(analysis)

    assert report["score"] >= 75

    assert report["strength"] in [

        "Strong",

        "Excellent"

    ]


def test_weak_password():

    analysis = analyze_password("abc")

    report = generate_score(analysis)

    assert report["score"] < 50


def test_verdict_exists():

    analysis = analyze_password("Password@123456")

    report = generate_score(analysis)

    assert "verdict" in report


def test_recommendations_type():

    analysis = analyze_password("password")

    report = generate_score(analysis)

    assert isinstance(

        report["recommendations"],

        list

    )


def test_character_counts():

    analysis = analyze_password("Password@123")

    report = generate_score(analysis)

    assert "character_counts" in report