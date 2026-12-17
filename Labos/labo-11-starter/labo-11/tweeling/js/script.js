// js/script.js - oefening 5: de tweeling
// Lees de opgave. index.html en css/stijl.css wijzig je niet.

const kleuren = ["paars", "rood", "blauw", "groen", "bruin"];
const ritme = 500;

const vakken = document.querySelectorAll(".vak");
const melding = document.querySelector(".melding");
const startKnop = document.querySelector(".start");
const stopKnop = document.querySelector(".stop");

let klok = null;

function willekeurigGetal(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function ronde() {
  for (const vak of vakken) {
    vak.dataset.kleur = kleuren[willekeurigGetal(0, kleuren.length - 1)];
    vak.textContent = willekeurigGetal(1, 9);
  }

  const [links, rechts] = vakken;
  const zelfdeKleur = links.dataset.kleur === rechts.dataset.kleur;
  const zelfdeGetal = links.textContent === rechts.textContent;

  if (zelfdeKleur && zelfdeGetal) {
    melding.textContent = "Zelfde kleur en zelfde getal";
  } else if (zelfdeKleur) {
    melding.textContent = "Zelfde kleur";
  } else if (zelfdeGetal) {
    melding.textContent = "Zelfde getal";
  } else {
    melding.textContent = "";
  }
}

function start() {
  clearInterval(klok);
  klok = setInterval(ronde, ritme);
}

function stop() {
  clearInterval(klok);
  klok = null;
}

startKnop.addEventListener("click", start);
stopKnop.addEventListener("click", stop);
