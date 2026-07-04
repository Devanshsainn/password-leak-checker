import hashlib
import requests

from services.scoring import calculate_score, get_risk

API_URL = "https://api.pwnedpasswords.com/range/"


def check_password(password):
    """
    Checks whether a password has appeared in the
    Have I Been Pwned database using the k-anonymity model.
    """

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