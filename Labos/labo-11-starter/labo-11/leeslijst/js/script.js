// js/script.js - oefening 4: de leeslijst
// Lees de opgave. index.html en css/stijl.css wijzig je niet.
// Twee arrays die bij elkaar horen via de index: titels[0] heeft paginas[0] bladzijden.

const titels = ["Het verdriet van België", "De helaasheid der dingen", "Wil", "Het smelt", "Oorlog en terpentijn", "De engelenmaker"];
const paginas = [744, 208, 336, 480, 336, 432];
const dikGrens = 400;

const lijst = document.querySelector(".boeken");
const stand = document.querySelector(".stand");

function toonStand() {
  const items = lijst.querySelectorAll("li");
  let aantalGelezen = 0;
  let bladzijden = 0;
  items.forEach((item, index) => {
    if (item.classList.contains("gelezen")) {
      aantalGelezen++;
      bladzijden += paginas[index];
    }
  });
  stand.textContent = `${aantalGelezen} van de ${titels.length} gelezen, samen ${bladzijden} bladzijden`;
}

function bouwLijst() {
  titels.forEach((titel, index) => {
    const item = document.createElement("li");
    const knop = document.createElement("button");
    const aantal = document.createElement("span");

    knop.type = "button";
    knop.textContent = titel;
    aantal.classList.add("paginas");
    aantal.textContent = `${paginas[index]} blz.`;
    item.classList.toggle("dik", paginas[index] > dikGrens);

    knop.addEventListener("click", () => {
      item.classList.toggle("gelezen");
      toonStand();
    });

    item.append(knop, aantal);
    lijst.append(item);
  });
}

bouwLijst();
toonStand();
