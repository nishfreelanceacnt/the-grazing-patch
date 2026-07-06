/* The Grazing Patch — shared site scripts */

// ----- Mobile nav toggle -----
document.addEventListener("DOMContentLoaded", function () {
  var toggle = document.querySelector(".nav-toggle");
  var links = document.querySelector(".nav-links");
  if (toggle && links) {
    toggle.addEventListener("click", function () {
      links.classList.toggle("open");
    });
  }

  // ----- Footer year -----
  var year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();
});

/* ============================================================
   DEMO MEMBER LOGIN
   This is a front-end-only demo so you can show the concept.
   It is NOT secure — before launch, replace it with a real
   auth + membership service (e.g. Memberstack, Outseta,
   Firebase Auth, or a custom backend with Stripe billing).
   Demo credentials: any email + password "grazer"
   ============================================================ */

var GP_AUTH_KEY = "gp_member";

function gpIsLoggedIn() {
  try {
    return localStorage.getItem(GP_AUTH_KEY) !== null;
  } catch (e) {
    return false;
  }
}

function gpMemberEmail() {
  try {
    return localStorage.getItem(GP_AUTH_KEY) || "";
  } catch (e) {
    return "";
  }
}

function gpLogin(email, password) {
  if (password === "grazer" && email.indexOf("@") > 0) {
    localStorage.setItem(GP_AUTH_KEY, email);
    return true;
  }
  return false;
}

function gpLogout() {
  localStorage.removeItem(GP_AUTH_KEY);
  window.location.reload();
}
