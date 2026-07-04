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

    if breached:
        score = max(score - 40, 0)

    return score


def get_risk(score):
    if score >= 80:
        return "Low"
    elif score >= 50:
        return "Medium"
    return "High"