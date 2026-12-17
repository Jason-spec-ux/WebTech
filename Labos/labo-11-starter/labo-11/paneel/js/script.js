// js/script.js - oefening 1: het paneel en de teller
// Lees de opgave. index.html en css/stijl.css wijzig je niet.

const paneelknop = document.querySelector(".paneelknop");
const paneel = document.querySelector(".paneel");
const bestelknop = document.querySelector(".bestel");
const teller = document.querySelector(".teller");

let aantalKoffies = 0;

function bestelKoffie() {
  aantalKoffies++;
  const woord = aantalKoffies === 1 ? "koffie" : "koffies";
  teller.textContent = `${aantalKoffies} ${woord} besteld`;
  teller.classList.toggle("druk", aantalKoffies >= 5);
}

function werkKnopBij(isOpen) {
  paneelknop.setAttribute("aria-expanded", `${isOpen}`);
  paneelknop.textContent = isOpen ? "Sluiten" : "Vandaag";
}

function schakelPaneel() {
  const isOpen = paneel.classList.toggle("open");
  werkKnopBij(isOpen);
}

function sluitMetEscape(e) {
  if (e.key === "Escape") {
    paneel.classList.remove("open");
    werkKnopBij(false);
  }
}

bestelknop.addEventListener("click", bestelKoffie);
paneelknop.addEventListener("click", schakelPaneel);
document.addEventListener("keydown", sluitMetEscape);
