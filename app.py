from flask import Flask, render_template, request

from services.password_checker import check_password

app = Flask(__name__)


@app.route("/")
def home():
    return render_template("index.html")


@app.route("/check", methods=["POST"])
def check():

    password = request.form["password"]

    result = check_password(password)

    return render_template(
        "report.html",
        password=password,
        result=result
    )


if __name__ == "__main__":
    app.run(debug=True)