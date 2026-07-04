// ===============================
// Elements
// ===============================

const password = document.getElementById("password");
const togglePassword = document.getElementById("togglePassword");

const strengthBar = document.getElementById("strengthBar");
const strengthText = document.getElementById("strengthText");

const length = document.getElementById("length");
const upper = document.getElementById("upper");
const lower = document.getElementById("lower");
const number = document.getElementById("number");
const symbol = document.getElementById("symbol");

const generateBtn = document.getElementById("generateBtn");
const copyBtn = document.getElementById("copyBtn");
const generatedPassword = document.getElementById("generatedPassword");
const lengthInput = document.getElementById("lengthInput");

// ===============================
// Show / Hide Password
// ===============================

togglePassword.addEventListener("click", () => {

    if(password.type === "password"){

        password.type = "text";
        togglePassword.textContent = "🙈";

    }

    else{

        password.type = "password";
        togglePassword.textContent = "👁";

    }

});

// ===============================
// Strength Checker
// ===============================

password.addEventListener("input", checkStrength);

function checkStrength(){

    const value = password.value;

    let score = 0;

    const hasLength = value.length >= 12;
    const hasUpper = /[A-Z]/.test(value);
    const hasLower = /[a-z]/.test(value);
    const hasNumber = /\d/.test(value);
    const hasSymbol = /[^A-Za-z0-9]/.test(value);

    update(length,hasLength,"12+ Characters");
    update(upper,hasUpper,"Uppercase");
    update(lower,hasLower,"Lowercase");
    update(number,hasNumber,"Number");
    update(symbol,hasSymbol,"Special Character");

    if(hasLength) score+=20;
    if(hasUpper) score+=20;
    if(hasLower) score+=20;
    if(hasNumber) score+=20;
    if(hasSymbol) score+=20;

    strengthBar.style.width = score + "%";

    if(score<=20){

        strengthBar.style.background="#ef4444";
        strengthText.textContent="Weak";

    }

    else if(score<=40){

        strengthBar.style.background="#f97316";
        strengthText.textContent="Fair";

    }

    else if(score<=60){

        strengthBar.style.background="#eab308";
        strengthText.textContent="Good";

    }

    else if(score<=80){

        strengthBar.style.background="#22c55e";
        strengthText.textContent="Strong";

    }

    else{

        strengthBar.style.background="#06b6d4";
        strengthText.textContent="Excellent";

    }

}

function update(element,state,label){

    element.textContent = state
        ? "✅ " + label
        : "❌ " + label;

}

// ===============================
// Password Generator
// ===============================

generateBtn.addEventListener("click",generatePassword);

function randomChar(chars){

    return chars[Math.floor(Math.random()*chars.length)];

}

function generatePassword(){

    const upperChars="ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    const lowerChars="abcdefghijklmnopqrstuvwxyz";
    const numberChars="0123456789";
    const symbolChars="!@#$%^&*()_+-=[]{}<>?";

    const allChars = upperChars+lowerChars+numberChars+symbolChars;

    const len = parseInt(lengthInput.value);

    let pass="";

    pass+=randomChar(upperChars);
    pass+=randomChar(lowerChars);
    pass+=randomChar(numberChars);
    pass+=randomChar(symbolChars);

    while(pass.length<len){

        pass+=randomChar(allChars);

    }

    pass = pass
        .split("")
        .sort(()=>Math.random()-0.5)
        .join("");

    generatedPassword.value = pass;

}

// ===============================
// Copy
// ===============================

copyBtn.addEventListener("click",()=>{

    if(generatedPassword.value==="") return;

    navigator.clipboard.writeText(generatedPassword.value);

    copyBtn.textContent="Copied!";

    setTimeout(()=>{

        copyBtn.textContent="Copy";

    },1500);

});
// ===============================
// Report Page Progress Bar
// ===============================

const reportBar = document.getElementById("strengthBar");

if (reportBar && reportBar.dataset.score) {

    reportBar.style.width = reportBar.dataset.score + "%";

}