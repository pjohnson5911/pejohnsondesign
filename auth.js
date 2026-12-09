
/* ========================================
   PORTFOLIO PASSWORD PROTECTION
   Casual access restriction only
   ======================================== */

/* Change your password here */
const PORTFOLIO_PASSWORD = "Johnson5911";

/* Browser session storage */
const AUTH_KEY = "portfolioUnlocked";

/* Identify the password page */
const isPasswordPage =
  window.location.pathname.endsWith("/password.html");

/* Check whether the visitor has unlocked the site */
const isUnlocked =
  sessionStorage.getItem(AUTH_KEY) === "true";


/* ========================================
   PROTECT WEBSITE PAGES
   ======================================== */

if (!isPasswordPage && !isUnlocked) {

  window.location.replace(
    new URL("password.html", window.location.href)
  );

}


/* ========================================
   PASSWORD FORM
   ======================================== */

document.addEventListener("DOMContentLoaded", () => {

  const form =
    document.getElementById("password-form");

  const input =
    document.getElementById("password-input");

  const error =
    document.getElementById("password-error");

  const toggle =
    document.getElementById("toggle-password");


  /* Skip the password screen if already unlocked */
  if (isPasswordPage && isUnlocked) {

    window.location.replace("index.html");

    return;

  }


  /* Check the entered password */
  if (form && input && error) {

    form.addEventListener("submit", (event) => {

      event.preventDefault();

      if (input.value === PORTFOLIO_PASSWORD) {

        sessionStorage.setItem(AUTH_KEY, "true");

        window.location.replace("index.html");

      } else {

        error.textContent =
          "Not quite! Give it another try.";

        input.classList.remove("password-shake");

        void input.offsetWidth;

        input.classList.add("password-shake");

        input.setAttribute("aria-invalid", "true");

        input.focus();

      }

    });

    input.addEventListener("input", () => {

      error.textContent = "";

      input.removeAttribute("aria-invalid");

    });

  }


  /* Show or hide the password */
  if (toggle && input) {

    toggle.addEventListener("click", () => {

      const isHidden = input.type === "password";

      input.type = isHidden ? "text" : "password";

      toggle.textContent = isHidden ? "Hide" : "Show";

      toggle.setAttribute(
        "aria-label",
        isHidden ? "Hide password" : "Show password"
      );

    });

  }

});


/* ========================================
   LOCK WEBSITE AGAIN
   ======================================== */

function lockPortfolio() {

  sessionStorage.removeItem(AUTH_KEY);

  window.location.replace("password.html");

}
