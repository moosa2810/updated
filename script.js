function openScreen(id) {
    document.getElementById("homeScreen").style.display = "none";
    document.querySelectorAll(".screen").forEach(s => s.style.display = "none");
    document.getElementById(id).style.display = "flex";
    clearErrors();
}

function goHome() {
    document.querySelectorAll(".screen").forEach(s => s.style.display = "none");
    document.getElementById("homeScreen").style.display = "block";
    clearErrors();
    removeinnertext();
}

function clearErrors() {
    document.querySelectorAll(".error").forEach(e => e.innerText = "");
}

function showSuccess(message) {
    document.querySelectorAll(".screen").forEach(s => s.style.display = "none");
    document.getElementById("successScreen").style.display = "flex";
    document.getElementById("successMessage").innerText = message;
}

// LOGIN
function validateLogin() {
    let email = document.getElementById("loginEmail").value.trim();
    let pass = document.getElementById("loginPassword").value.trim();

    document.getElementById("loginEmailError").innerText = email ? "" : "Email required";
    document.getElementById("loginPasswordError").innerText = pass ? "" : "Password required";

    if (email && pass) showSuccess("Login Successful!");
}

// SIGN IN
function validateSignin() {
    let u = document.getElementById("signinUsername").value.trim();
    let e = document.getElementById("signinEmail").value.trim();
    let p = document.getElementById("signinPassword").value.trim();

    document.getElementById("signinUsernameError").innerText = u ? "" : "Username required";
    document.getElementById("signinEmailError").innerText = e ? "" : "Email required";
    document.getElementById("signinPasswordError").innerText = p ? "" : "Password required";

    if (u && e && p) showSuccess("Sign In Successful!");
}

// SIGN UP
function validateSignup() {
    let f = document.getElementById("firstName").value.trim();
    let l = document.getElementById("lastName").value.trim();
    let u = document.getElementById("signupUsername").value.trim();
    let e = document.getElementById("signupEmail").value.trim();
    let p = document.getElementById("signupPassword").value.trim();

    document.getElementById("firstNameError").innerText = f ? "" : "First name required";
    document.getElementById("lastNameError").innerText = l ? "" : "Last name required";
    document.getElementById("signupUsernameError").innerText = u ? "" : "Username required";
    document.getElementById("signupEmailError").innerText = e ? "" : "Email required";
    document.getElementById("signupPasswordError").innerText = p ? "" : "Password required";

    if (f && l && u && e && p) showSuccess("Sign Up Successful!");
}