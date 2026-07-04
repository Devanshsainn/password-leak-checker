import logging
from flask import Flask, render_template, request

from services.password_checker import check_password

app = Flask(__name__)

# -----------------------------
# Logging Configuration
# -----------------------------
logging.basicConfig(
    level=logging.INFO,
    format="%(asctime)s - %(levelname)s - %(message)s"
)

logger = logging.getLogger(__name__)


# -----------------------------
# Home Page
# -----------------------------
@app.route("/")
def home():
    return render_template("index.html")


# -----------------------------
# Password Check Route
# -----------------------------
@app.route("/check", methods=["POST"])
def check():

    password = request.form["password"]

    # Never log the password itself!
    logger.info("Received password breach check request")

    try:

        result = check_password(password)

        logger.info("Password check completed successfully")

        return render_template(
            "report.html",
            password=password,
            result=result
        )

    except Exception as e:

        logger.exception("Error while checking password")

        return render_template(
            "error.html",
            message="The breach checking service is temporarily unavailable. Please try again later."
        ), 500


# -----------------------------
# Custom Error Pages
# -----------------------------
@app.errorhandler(404)
def page_not_found(error):
    return render_template(
        "error.html",
        message="404 - Page Not Found"
    ), 404


@app.errorhandler(500)
def internal_server_error(error):
    return render_template(
        "error.html",
        message="500 - Internal Server Error"
    ), 500


# -----------------------------
# Run Application
# -----------------------------
if __name__ == "__main__":
    logger.info("CyberShield started successfully")
    app.run(debug=True)