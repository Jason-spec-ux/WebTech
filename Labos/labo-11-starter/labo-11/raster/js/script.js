// js/script.js - oefening 2: het raster
// Lees de opgave. index.html en css/stijl.css wijzig je niet.

const kleuren = ["rood", "geel", "blauw", "wit"];
const aantalVakken = 300;

const raster = document.querySelector(".raster");
const opnieuwKnop = document.querySelector(".opnieuw");

function willekeurigGetal(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function bouwRaster() {
  raster.replaceChildren();
  for (let i = 0; i < aantalVakken; i++) {
    const vak = document.createElement("p");
    const kleur = kleuren[willekeurigGetal(0, kleuren.length - 1)];
    vak.classList.add(kleur);
    raster.append(vak);
  }
}

opnieuwKnop.addEventListener("click", bouwRaster);
bouwRaster();
