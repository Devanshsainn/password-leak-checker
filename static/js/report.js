document.addEventListener("DOMContentLoaded", () => {

    const storedReport = sessionStorage.getItem("cybershield_report");

    if (!storedReport) {

        window.location.href = "/";
        return;

    }

    const report = JSON.parse(storedReport);

    const scoreCircle = document.getElementById("scoreCircle");
    const scoreValue = document.getElementById("scoreValue");
    const strengthText = document.getElementById("strengthText");
    const strengthValue = document.getElementById("strengthValue");
    const passwordLength = document.getElementById("passwordLength");
    const entropyValue = document.getElementById("entropyValue");
    const crackTime = document.getElementById("crackTime");
    const breachStatus = document.getElementById("breachStatus");

    const uppercaseCount = document.getElementById("uppercaseCount");
    const lowercaseCount = document.getElementById("lowercaseCount");
    const numberCount = document.getElementById("numberCount");
    const symbolCount = document.getElementById("symbolCount");

    const checksList = document.getElementById("checksList");
    const recommendationList = document.getElementById("recommendationList");
    const securityVerdict = document.getElementById("securityVerdict");

    scoreCircle.textContent = report.score;

    scoreValue.textContent = report.score + "/100";

    strengthText.textContent = report.strength;

    strengthValue.textContent = report.strength;

    passwordLength.textContent = report.length;

    entropyValue.textContent = report.entropy + " bits";

    crackTime.textContent = report.crack_time;

    breachStatus.textContent = report.breached ? "Yes ⚠️" : "No ✅";

    uppercaseCount.textContent = report.character_counts.uppercase;

    lowercaseCount.textContent = report.character_counts.lowercase;

    numberCount.textContent = report.character_counts.numbers;

    symbolCount.textContent = report.character_counts.symbols;

    securityVerdict.textContent = report.verdict;

    let color = "#ef4444";

    switch (report.strength) {

        case "Excellent":

            color = "#22c55e";
            break;

        case "Strong":

            color = "#84cc16";
            break;

        case "Moderate":

            color = "#f59e0b";
            break;

        case "Weak":

            color = "#fb923c";
            break;

        default:

            color = "#ef4444";

    }

    scoreCircle.style.borderColor = color;
    scoreCircle.style.color = color;
        checksList.innerHTML = "";

    if (Array.isArray(report.checks)) {

        report.checks.forEach((check) => {

            const li = document.createElement("li");

            li.textContent = check;

            checksList.appendChild(li);

        });

    }

    recommendationList.innerHTML = "";

    if (
        Array.isArray(report.recommendations) &&
        report.recommendations.length > 0
    ) {

        report.recommendations.forEach((recommendation) => {

            const li = document.createElement("li");

            li.textContent = recommendation;

            recommendationList.appendChild(li);

        });

    } else {

        const li = document.createElement("li");

        li.textContent =
            "Excellent password. No additional recommendations.";

        recommendationList.appendChild(li);

    }

});