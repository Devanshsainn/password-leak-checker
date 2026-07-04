const password = document.getElementById("password");
const bar = document.getElementById("strengthBar");
const text = document.getElementById("strengthText");

const length = document.getElementById("length");
const upper = document.getElementById("upper");
const lower = document.getElementById("lower");
const number = document.getElementById("number");
const symbol = document.getElementById("symbol");

password.addEventListener("input", checkStrength);

function checkStrength() {

    const value = password.value;

    let score = 0;

    const hasLength = value.length >= 12;
    const hasUpper = /[A-Z]/.test(value);
    const hasLower = /[a-z]/.test(value);
    const hasNumber = /\d/.test(value);
    const hasSymbol = /[^A-Za-z0-9]/.test(value);

    update(length, hasLength, "12+ Characters");
    update(upper, hasUpper, "Uppercase");
    update(lower, hasLower, "Lowercase");
    update(number, hasNumber, "Number");
    update(symbol, hasSymbol, "Special Character");

    if (hasLength) score += 20;
    if (hasUpper) score += 20;
    if (hasLower) score += 20;
    if (hasNumber) score += 20;
    if (hasSymbol) score += 20;

    bar.style.width = score + "%";

    if (score <= 20) {
        bar.style.background = "#ef4444";
        text.textContent = "Weak";
    } else if (score <= 40) {
        bar.style.background = "#f97316";
        text.textContent = "Fair";
    } else if (score <= 60) {
        bar.style.background = "#eab308";
        text.textContent = "Good";
    } else if (score <= 80) {
        bar.style.background = "#22c55e";
        text.textContent = "Strong";
    } else {
        bar.style.background = "#06b6d4";
        text.textContent = "Excellent";
    }
}

function update(element, state, label) {

    element.textContent = state
        ? "✅ " + label
        : "❌ " + label;

}

const generateBtn = document.getElementById("generateBtn");
const copyBtn = document.getElementById("copyBtn");
const generatedPassword = document.getElementById("generatedPassword");
const lengthInput = document.getElementById("lengthInput");

const charset =
"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()_+-=[]{}|;:,.<>?";

generateBtn.addEventListener("click", generatePassword);
copyBtn.addEventListener("click", copyPassword);

function generatePassword() {

    let password = "";

    const length = parseInt(lengthInput.value);

    for(let i = 0; i < length; i++){

        const random = Math.floor(Math.random() * charset.length);

        password += charset[random];

    }

    generatedPassword.value = password;

}

function copyPassword(){

    if(generatedPassword.value === "") return;

    navigator.clipboard.writeText(generatedPassword.value);

    copyBtn.textContent = "Copied!";

    setTimeout(()=>{

        copyBtn.textContent = "Copy";

    },1500);

}