// js/script.js - oefening 3: het flatgebouw
// Lees de opgave. index.html en css/stijl.css wijzig je niet.

const maxBewoners = 5;

const ramen = document.querySelectorAll(".raam");
const deur = document.querySelector(".deur");
const plaatje = document.querySelector(".plaatje");

function willekeurigGetal(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function belAan() {
  let totaal = 0;
  for (const raam of ramen) {
    const bewoners = willekeurigGetal(1, maxBewoners);
    raam.textContent = bewoners;
    raam.classList.toggle("vol", bewoners === maxBewoners);
    totaal += bewoners;
  }
  plaatje.textContent = `Aantal bewoners: ${totaal}`;
}

deur.addEventListener("click", belAan);
