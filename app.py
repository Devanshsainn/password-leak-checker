from flask import Flask, render_template, request
import hashlib
import requests

app = Flask(__name__)


def check_password_pwned(password):
    sha1_password = hashlib.sha1(password.encode("utf-8")).hexdigest().upper()

    prefix = sha1_password[:5]
    suffix = sha1_password[5:]

    response = requests.get(
        f"https://api.pwnedpasswords.com/range/{prefix}",
        timeout=10,
    )

    if response.status_code != 200:
        return None

    hashes = (line.split(":") for line in response.text.splitlines())

    for h, count in hashes:
        if h == suffix:
            return int(count)

    return 0


@app.route("/")
def home():
    return render_template("index.html")


@app.route("/check", methods=["POST"])
def check():
    password = request.form["password"]

    count = check_password_pwned(password)

    return render_template(
        "result.html",
        password=password,
        count=count,
    )


if __name__ == "__main__":
    app.run(debug=True)