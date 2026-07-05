document.addEventListener("DOMContentLoaded", () => {

    const passwordInput = document.getElementById("password");
    const passwordForm = document.getElementById("passwordForm");
    const togglePassword = document.getElementById("togglePassword");
    const scrollButton = document.getElementById("scrollButton");

    const strengthFill = document.getElementById("strengthFill");
    const strengthLabel = document.getElementById("strengthLabel");
    const strengthPercent = document.getElementById("strengthPercent");

    const lengthCheck = document.getElementById("lengthCheck");
    const upperCheck = document.getElementById("upperCheck");
    const lowerCheck = document.getElementById("lowerCheck");
    const numberCheck = document.getElementById("numberCheck");
    const symbolCheck = document.getElementById("symbolCheck");

    function updateCheck(element, passed, text) {

        element.textContent = (passed ? "✅ " : "❌ ") + text;
        element.style.color = passed ? "#22c55e" : "#ef4444";

    }

    function calculateLocalScore(password) {

        let score = 0;

        const hasLength = password.length >= 12;
        const hasUpper = /[A-Z]/.test(password);
        const hasLower = /[a-z]/.test(password);
        const hasNumber = /\d/.test(password);
        const hasSymbol = /[^A-Za-z0-9]/.test(password);

        updateCheck(lengthCheck, hasLength, "Minimum 12 characters");
        updateCheck(upperCheck, hasUpper, "Uppercase Letter");
        updateCheck(lowerCheck, hasLower, "Lowercase Letter");
        updateCheck(numberCheck, hasNumber, "Number");
        updateCheck(symbolCheck, hasSymbol, "Special Character");

        if (hasLength) score += 25;
        if (hasUpper) score += 15;
        if (hasLower) score += 15;
        if (hasNumber) score += 15;
        if (hasSymbol) score += 20;

        if (password.length >= 16) {

            score += 10;

        }

        if (password.length >= 20) {

            score += 5;

        }

        if (score > 100) {

            score = 100;

        }

        return score;

    }

    function updateStrengthBar(score) {

        let color = "#ef4444";
        let label = "Very Weak";

        if (score >= 90) {

            color = "#22c55e";
            label = "Excellent";

        } else if (score >= 75) {

            color = "#84cc16";
            label = "Strong";

        } else if (score >= 55) {

            color = "#f59e0b";
            label = "Moderate";

        } else if (score >= 35) {

            color = "#fb923c";
            label = "Weak";

        }

        strengthFill.style.width = score + "%";
        strengthFill.style.background = color;

        strengthPercent.textContent = score + "%";
        strengthLabel.textContent = label;

    }

    passwordInput.addEventListener("input", () => {

        const password = passwordInput.value;

        const score = calculateLocalScore(password);

        updateStrengthBar(score);

    });

    if (togglePassword) {

        togglePassword.addEventListener("click", () => {

            if (passwordInput.type === "password") {

                passwordInput.type = "text";
                togglePassword.textContent = "🙈";

            } else {

                passwordInput.type = "password";
                togglePassword.textContent = "👁";

            }

        });

    }

    if (scrollButton) {

        scrollButton.addEventListener("click", () => {

            document.getElementById("scanner").scrollIntoView({

                behavior: "smooth"

            });

        });

    }
    passwordForm.addEventListener("submit", async (event) => {

        event.preventDefault();

        const password = passwordInput.value.trim();

        if (password.length === 0) {

            alert("Please enter a password.");

            passwordInput.focus();

            return;

        }

        const submitButton = passwordForm.querySelector(".analyze-btn");

        const originalText = submitButton.textContent;

        submitButton.disabled = true;
        submitButton.textContent = "Analyzing...";

        try {

            const response = await fetch("/analyze", {

                method: "POST",

                headers: {

                    "Content-Type": "application/json"

                },

                body: JSON.stringify({

                    password: password

                })

            });

            const result = await response.json();

            if (!response.ok) {

                throw new Error(

                    result.error ||

                    "Unable to analyze password."

                );

            }

            sessionStorage.setItem(

                "cybershield_report",

                JSON.stringify(result)

            );

            window.location.href = "/report";

        } catch (error) {

            console.error(error);

            alert(error.message);

        } finally {

            submitButton.disabled = false;

            submitButton.textContent = originalText;

        }

    });

    passwordInput.addEventListener("keydown", (event) => {

        if (event.key === "Enter") {

            passwordForm.requestSubmit();

        }

    });

    passwordInput.focus();
        calculateLocalScore("");
    updateStrengthBar(0);

});