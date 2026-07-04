import hashlib
import requests

API_URL = "https://api.pwnedpasswords.com/range/"


def calculate_score(password, breached):
    score = 0

    if len(password) >= 12:
        score += 20

    if any(c.isupper() for c in password):
        score += 20

    if any(c.islower() for c in password):
        score += 20

    if any(c.isdigit() for c in password):
        score += 20

    if any(not c.isalnum() for c in password):
        score += 20

    # Deduct points if the password has been found in a breach
    if breached:
        score = max(score - 40, 0)

    return score


def get_risk(score):
    if score >= 80:
        return "Low"
    elif score >= 50:
        return "Medium"
    else:
        return "High"


def check_password(password):

    sha1_hash = hashlib.sha1(
        password.encode("utf-8")
    ).hexdigest().upper()

    prefix = sha1_hash[:5]
    suffix = sha1_hash[5:]

    response = requests.get(
        API_URL + prefix,
        timeout=10
    )

    if response.status_code != 200:
        raise Exception("HIBP API unavailable")

    hashes = (
        line.split(":")
        for line in response.text.splitlines()
    )

    for h, count in hashes:

        if h == suffix:

            score = calculate_score(password, True)

            return {
                "breached": True,
                "count": int(count),
                "risk": get_risk(score),
                "score": score
            }

    score = calculate_score(password, False)

    return {
        "breached": False,
        "count": 0,
        "risk": get_risk(score),
        "score": score
    }