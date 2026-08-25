/* =========================================
   DIGITALSHIELD JAVASCRIPT
   COMPLETE LOGIN SYSTEM
========================================= */


/* =========================================
   THEME
========================================= */

function toggleTheme() {

    document.body.classList.toggle("light");

    const button =
        document.querySelector(".theme-button");

    if (!button) {
        return;
    }

    if (document.body.classList.contains("light")) {

        button.innerHTML = "🌙";

    } else {

        button.innerHTML = "☀️";
    }
}


/* =========================================
   CHECK LOGIN
========================================= */

function isLoggedIn() {

    return (
        localStorage.getItem(
            "digitalShieldLoggedIn"
        ) === "true"
    );
}


/* =========================================
   GET USER EMAIL
========================================= */

function getLoggedUser() {

    return (
        localStorage.getItem(
            "digitalShieldUser"
        ) || ""
    );
}


/* =========================================
   SHOW / HIDE PASSWORD
========================================= */

function togglePassword() {

    const password =
        document.getElementById("password");

    const button =
        document.getElementById("passwordButton");


    if (!password || !button) {
        return;
    }


    if (password.type === "password") {

        password.type = "text";

        button.innerHTML = "🙈";

    } else {

        password.type = "password";

        button.innerHTML = "👁️";
    }
}


/* =========================================
   LOGIN USER
========================================= */

function loginUser() {

    const email =
        document.getElementById("email");

    const password =
        document.getElementById("password");

    const message =
        document.getElementById("loginMessage");

    const userStatus =
        document.getElementById("userStatus");

    const loggedUser =
        document.getElementById("loggedUser");


    /* CHECK ELEMENTS */

    if (
        !email ||
        !password ||
        !message
    ) {

        return;
    }


    /* GET VALUES */

    const emailValue =
        email.value.trim();

    const passwordValue =
        password.value.trim();


    /* =====================================
       EMPTY CHECK
    ====================================== */

    if (
        emailValue === "" ||
        passwordValue === ""
    ) {

        message.style.color =
            "#ff6b7a";

        message.innerHTML =
            "⚠️ Please enter email and password.";

        return;
    }


    /* =====================================
       EMAIL VALIDATION
    ====================================== */

    const emailPattern =
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/;


    if (
        !emailPattern.test(emailValue)
    ) {

        message.style.color =
            "#ff6b7a";

        message.innerHTML =
            "⚠️ Please enter a valid email address.";

        return;
    }


    /* =====================================
       PASSWORD VALIDATION
    ====================================== */

    if (
        passwordValue.length < 6
    ) {

        message.style.color =
            "#ff6b7a";

        message.innerHTML =
            "⚠️ Password must be at least 6 characters.";

        return;
    }


    /* =====================================
       SAVE LOGIN INFORMATION
    ====================================== */

    localStorage.setItem(
        "digitalShieldLoggedIn",
        "true"
    );


    localStorage.setItem(
        "digitalShieldUser",
        emailValue
    );


    /* =====================================
       SUCCESS MESSAGE
    ====================================== */

    message.style.color =
        "#55e6a5";

    message.innerHTML =
        "✅ Login successful!";


    /* =====================================
       SHOW USER STATUS
    ====================================== */

    if (
        userStatus &&
        loggedUser
    ) {

        loggedUser.innerHTML =
            emailValue;

        userStatus.style.display =
            "block";
    }


    /* =====================================
       CHANGE LOGIN BUTTON
    ====================================== */

    const loginButton =
        document.querySelector(
            ".login-button"
        );


    if (loginButton) {

        loginButton.innerHTML =
            "Login Successful ✓";

        loginButton.disabled =
            true;

    }


    /* =====================================
       REDIRECT TO HOME
    ====================================== */

    setTimeout(
        function () {

            window.location.href =
                "index.html";

        },
        1500
    );

}


/* =========================================
   FORGOT PASSWORD
========================================= */

function forgotPassword(event) {

    if (event) {

        event.preventDefault();

    }


    const message =
        document.getElementById(
            "loginMessage"
        );


    if (!message) {

        return;

    }


    message.style.color =
        "#00bfff";


    message.innerHTML =
        "ℹ️ Password recovery will be available soon.";

}


/* =========================================
   CREATE ACCOUNT
========================================= */

function showSignup(event) {

    if (event) {

        event.preventDefault();

    }


    const message =
        document.getElementById(
            "loginMessage"
        );


    if (!message) {

        return;

    }


    message.style.color =
        "#00bfff";


    message.innerHTML =
        "ℹ️ Account registration will be available soon.";

}


/* =========================================
   LOGOUT
========================================= */

function logoutUser() {

    localStorage.removeItem(
        "digitalShieldLoggedIn"
    );


    localStorage.removeItem(
        "digitalShieldUser"
    );


    window.location.href =
        "index.html";

}


/* =========================================
   PROTECT WEBSITE LINKS
========================================= */

function protectLinks() {

    const protectedLinks =
        document.querySelectorAll(
            ".protected-link"
        );


    protectedLinks.forEach(
        function(link) {

            link.addEventListener(
                "click",
                function(event) {

                    if (!isLoggedIn()) {

                        event.preventDefault();

                        window.location.href =
                            "login.html";

                    }

                }
            );

        }
    );

}


/* =========================================
   SHOW PROTECTED CONTENT
========================================= */

function showProtectedContent() {

    const protectedContent =
        document.getElementById(
            "protectedContent"
        );


    if (!protectedContent) {

        return;

    }


    if (isLoggedIn()) {

        protectedContent.style.display =
            "block";

    } else {

        protectedContent.style.display =
            "none";

    }

}


/* =========================================
   SHOW LOGGED USER ON HOME PAGE
========================================= */

function showUserOnHome() {

    const user =
        getLoggedUser();


    const userElements =
        document.querySelectorAll(
            ".logged-user"
        );


    userElements.forEach(
        function(element) {

            if (user) {

                element.innerHTML =
                    "👤 " + user;

            }

        }
    );

}


/* =========================================
   LOGIN STATUS ON HOME PAGE
========================================= */

function updateHomeLogin() {

    const loginLinks =
        document.querySelectorAll(
            ".login-link"
        );


    if (!loginLinks.length) {

        return;

    }


    loginLinks.forEach(
        function(link) {

            if (isLoggedIn()) {

                link.innerHTML =
                    "Logout";

                link.href =
                    "#";


                link.onclick =
                    function(event) {

                        event.preventDefault();

                        logoutUser();

                    };

            }

        }
    );

}


/* =========================================
   PROTECT CURRENT PAGE
========================================= */

function protectCurrentPage() {

    const currentPage =
        window.location.pathname
        .split("/")
        .pop()
        .toLowerCase();


    const publicPages = [

        "",
        "index.html",
        "login.html"

    ];


    if (
        publicPages.includes(
            currentPage
        )
    ) {

        return;

    }


    if (!isLoggedIn()) {

        window.location.href =
            "login.html";

    }

}


/* =========================================
   LOGIN PAGE STATUS
========================================= */

function showLoginStatus() {

    const currentPage =
        window.location.pathname
        .split("/")
        .pop()
        .toLowerCase();


    if (
        currentPage !==
        "login.html"
    ) {

        return;

    }


    const user =
        getLoggedUser();


    const userStatus =
        document.getElementById(
            "userStatus"
        );


    const loggedUser =
        document.getElementById(
            "loggedUser"
        );


    if (
        isLoggedIn() &&
        userStatus &&
        loggedUser
    ) {

        loggedUser.innerHTML =
            user;

        userStatus.style.display =
            "block";

    }

}


/* =========================================
   PAGE LOAD
========================================= */

document.addEventListener(
    "DOMContentLoaded",
    function() {


        /* Check protected pages */

        protectCurrentPage();


        /* Protect navigation */

        protectLinks();


        /* Show protected content */

        showProtectedContent();


        /* Show logged user */

        showUserOnHome();


        /* Update login button */

        updateHomeLogin();


        /* Show login status */

        showLoginStatus();

    }
);