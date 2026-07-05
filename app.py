from flask import Flask, render_template, request, jsonify

from services.password_checker import analyze_password
from services.scoring import generate_score


app = Flask(__name__)


@app.route("/")
def home():
    return render_template("index.html")


@app.route("/report")
def report():
    return render_template("report.html")


@app.route("/analyze", methods=["POST"])
def analyze():

    try:

        data = request.get_json()

        if not data:

            return jsonify({

                "error": "Request body is missing."

            }), 400

        password = data.get("password", "").strip()

        if not password:

            return jsonify({

                "error": "Password cannot be empty."

            }), 400

        analysis = analyze_password(password)

        result = generate_score(analysis)

        return jsonify(result)

    except Exception as error:

        return jsonify({

            "error": str(error)

        }), 500
    
if __name__ == "__main__":

    app.run(

        host="0.0.0.0",

        port=5000,

        debug=True

    )