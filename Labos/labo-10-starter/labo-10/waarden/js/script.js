// js/script.js - oefening 2: waarden en rekenen
// Schrijf onder elke opdracht je code. Alles verschijnt in de console.
// Regels: const tenzij je een reden hebt voor let, template literals, puntkomma's.

// 2.1 Maak variabelen voor je voornaam, je naam en je woonplaats.
//     Toon: Hallo, ik ben Bert Sterkx en ik woon in Antwerpen.
//     (met je eigen gegevens, in één template literal)

console.log("Hallo ik ben Jason Van Landeghem ik woon in Beveren");
// 2.2 Maak urenInEenDag, dagenInEenJaar en urenInEenJaar (die laatste bereken je).
//     Toon: In een jaar zijn er 8760 uren.
let urenInEenDag = 24;
let dagenInEenJaar = 365;
let urenInEenJaar = urenInEenDag * dagenInEenJaar;
console.log(urenInEenJaar)

// 2.3 Bereken op dezelfde manier het aantal minuten in een decennium (reken met 365 dagen).
//     Kies zelf goede namen. Toon: In een decennium zijn er ... minuten.
let aantal = (10*365) * 24 * 60;
console.log(aantal)

// 2.4 Hoeveel seconden ben jij oud? Vertrek van je leeftijd in jaren.
//     Toon: Ik ben ongeveer ... seconden oud.
let seconden = (365*18) * 24 * 24 * 60;
console.log(seconden)
// 2.5 Iemand is 912000000 seconden oud. Hoeveel volledige jaren is dat?
//     Toon: Wie 912000000 seconden oud is, is ... jaar.

let secondenOud = 912000000;
let volledigejaren = 912000000/86400;
console.log(volledigejaren);

// 2.6 Een rechthoek: basisInCm is 2, hoogteInCm is 3.
//     Toon: De oppervlakte is 6 cm².
//     Toon: De omtrek is 10 cm.
let basisInCm = 2;
let hoogteInCm = 3;
let oppervlakte = basisInCm * hoogteInCm;
let omtrek = basisInCm * 2 + hoogteInCm * 2;
console.log(oppervlakte);
console.log(omtrek);

// 2.7 Een koffie kost 3.2 euro. Je bestelt er 3.
//     Toon eerst het totaal zoals JavaScript het berekent.
//     Toon dan: Totaal: 9.60 euro
let koffie = 3.2;
let aantalKoffie = 3;
let totaalKoffie = koffie * aantalKoffie;
console.log(totaalKoffie);
// 2.8 Een string heeft eigenschappen en methods.
const zin = "Edgar Degas was a French artist famous for his paintings, sculptures, prints, and drawings.";
//     Toon het aantal tekens van zin.
//     Toon alleen het stuk "French artist" (slice).
//     Toon de zin met "famous" vervangen door "known".
//     Toon de zin in hoofdletters.
//     Toon of het woord "dance" in de zin staat.
console.log(zin.length)
console.log(zin.slice(18,31))
console.log(zin.replace("famous","known"))
console.log(zin.toUpperCase())
console.log()
