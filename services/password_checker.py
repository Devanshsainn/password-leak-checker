import math
import re


COMMON_PASSWORDS = {
    "password",
    "password123",
    "123456",
    "12345678",
    "123456789",
    "qwerty",
    "admin",
    "welcome",
    "letmein",
    "abc123"
}


def calculate_entropy(password):

    charset = 0

    if re.search(r"[a-z]", password):
        charset += 26

    if re.search(r"[A-Z]", password):
        charset += 26

    if re.search(r"\d", password):
        charset += 10

    if re.search(r"[^A-Za-z0-9]", password):
        charset += 32

    if charset == 0:
        return 0

    return round(len(password) * math.log2(charset), 2)


def has_sequential_characters(password):

    password = password.lower()

    sequences = [

        "abcdefghijklmnopqrstuvwxyz",

        "0123456789",

        "qwertyuiop",

        "asdfghjkl",

        "zxcvbnm"

    ]

    for sequence in sequences:

        for index in range(len(sequence) - 2):

            part = sequence[index:index + 3]

            if part in password:
                return True

    return False


def has_repeated_characters(password):

    return bool(re.search(r"(.)\1{2,}", password))


def analyze_password(password):

    uppercase = len(re.findall(r"[A-Z]", password))

    lowercase = len(re.findall(r"[a-z]", password))

    numbers = len(re.findall(r"\d", password))

    symbols = len(re.findall(r"[^A-Za-z0-9]", password))

    entropy = calculate_entropy(password)

    recommendations = []

    checks = []
    if len(password) >= 12:

        checks.append("✓ Minimum 12 characters")

    else:

        checks.append("✗ Password should contain at least 12 characters")
        recommendations.append("Increase the password length to at least 12 characters.")

    if uppercase:

        checks.append("✓ Contains uppercase letters")

    else:

        checks.append("✗ Missing uppercase letters")
        recommendations.append("Add at least one uppercase letter.")

    if lowercase:

        checks.append("✓ Contains lowercase letters")

    else:

        checks.append("✗ Missing lowercase letters")
        recommendations.append("Add at least one lowercase letter.")

    if numbers:

        checks.append("✓ Contains numbers")

    else:

        checks.append("✗ Missing numbers")
        recommendations.append("Include one or more numeric digits.")

    if symbols:

        checks.append("✓ Contains special characters")

    else:

        checks.append("✗ Missing special characters")
        recommendations.append("Use special characters such as ! @ # $ % & *.")

    if password.lower() in COMMON_PASSWORDS:

        recommendations.append("Avoid using common or easily guessed passwords.")

    if has_sequential_characters(password):

        recommendations.append("Avoid sequential patterns such as abc, 123 or qwerty.")

    if has_repeated_characters(password):

        recommendations.append("Avoid repeating the same character multiple times.")

    breached = password.lower() in COMMON_PASSWORDS

    return {

        "password": password,

        "length": len(password),

        "uppercase": uppercase,

        "lowercase": lowercase,

        "numbers": numbers,

        "symbols": symbols,

        "entropy": entropy,

        "checks": checks,

        "recommendations": recommendations,

        "breached": breached,

        "character_counts": {

            "uppercase": uppercase,

            "lowercase": lowercase,

            "numbers": numbers,

            "symbols": symbols

        }

    }