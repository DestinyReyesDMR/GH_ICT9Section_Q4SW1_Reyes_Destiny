let attempts = 3;

function password_verification() {
    let username = document.getElementById('user').value;
    let password = document.getElementById('pass').value;
    let button = document.querySelector('.custom-btn');

    if (attempts <= 0) {
        window.alert("Account locked. No more attempts allowed.");
        button.disabled = true;
        return;
    }

    if (username === 'sicksiben67' && password === 'getwellsoonben') {
        window.alert('Welcome sicksiben67!');
        attempts = 3; // reset if correct
    } else {
        attempts--;
        window.alert(`Invalid username and/or password. Attempts left: ${attempts}`);

        if (attempts === 0) {
            window.alert("You have been locked out.");
            button.disabled = true;
        }
    }
}

function text_appear() {
    const checkbox = document.getElementById('save');

    if (checkbox.checked) {
        document.getElementById('output').innerHTML =
            'Your password and user are now saved!';
    } else {
        document.getElementById('output').innerHTML = "";
    }
}

// Forgot username/password click
document.addEventListener("DOMContentLoaded", function () {
    const forgot = document.querySelector("u");

    forgot.style.cursor = "pointer";

    forgot.addEventListener("click", function () {
        window.alert("Hint: Username = student67 | Password = 1234567");
    });
});