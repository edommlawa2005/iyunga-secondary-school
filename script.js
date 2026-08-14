/* =========================
   LEARN MORE BUTTON
========================= */

function showMessage() {

    alert("Welcome to Iyunga Secondary School!");

}


/* =========================
   MOBILE NAVIGATION
========================= */

function toggleMenu() {

    const menu = document.querySelector("nav ul");

    menu.classList.toggle("active");

}


/* =========================
   SIMPLE HERO ANIMATION
========================= */

const hero = document.querySelector(".hero");

hero.addEventListener("click", function () {

    hero.style.transform = "scale(1.02)";

    setTimeout(function () {

        hero.style.transform = "scale(1)";

    }, 300);

});
/* =========================
   MESSAGE FORM
========================= */

const messageForm = document.getElementById("messageForm");

messageForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("name").value;

    const formMessage = document.getElementById("formMessage");

    formMessage.textContent =
        "Thank you, " + name + "! Your message has been received.";

    messageForm.reset();

});