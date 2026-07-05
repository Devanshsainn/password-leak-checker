def generate_score(analysis):

    score = 0

    length = analysis["length"]

    uppercase = analysis["uppercase"]

    lowercase = analysis["lowercase"]

    numbers = analysis["numbers"]

    symbols = analysis["symbols"]

    entropy = analysis["entropy"]

    breached = analysis["breached"]

    recommendations = list(analysis["recommendations"])

    checks = analysis["checks"]

    if length >= 12:
        score += 25
    elif length >= 8:
        score += 15

    if uppercase:
        score += 15

    if lowercase:
        score += 15

    if numbers:
        score += 15

    if symbols:
        score += 20

    if entropy >= 80:
        score += 10
    elif entropy >= 60:
        score += 5

    if breached:
        score -= 20

    if score < 0:
        score = 0

    if score > 100:
        score = 100

    if score >= 90:

        strength = "Excellent"

        crack_time = "Millions of years"

        verdict = (
            "Excellent password. It follows modern password security "
            "recommendations and would be extremely difficult to crack."
        )

    elif score >= 75:

        strength = "Strong"

        crack_time = "Centuries"

        verdict = (
            "Strong password with good complexity. "
            "Only minor improvements are possible."
        )

    elif score >= 55:

        strength = "Moderate"

        crack_time = "Several years"

        verdict = (
            "Moderately secure password. "
            "Adding more complexity will improve security."
        )

    elif score >= 35:

        strength = "Weak"

        crack_time = "Several days"

        verdict = (
            "Weak password. It should be strengthened before being used."
        )

    else:

        strength = "Very Weak"

        crack_time = "Instantly"

        verdict = (
            "Very weak password. It is highly vulnerable to guessing and "
            "dictionary attacks."
        )

    if not recommendations:

        recommendations.append(
            "Excellent password. Continue using unique passwords for every account."
        )

    return {

        "score": score,

        "strength": strength,

        "length": length,

        "entropy": entropy,

        "crack_time": crack_time,

        "breached": breached,

        "checks": checks,

        "recommendations": recommendations,

        "character_counts": analysis["character_counts"],

        "verdict": verdict

    }