const prompt = require('prompt-sync')();
var dammiAnno= Number(prompt("Inserisci un anno:"));
if (dammiAnno %4==0 && dammiAnno %100 !== 0 || dammiAnno %400==0) {
    console.log(dammiAnno + " è un anno bisestile.");
} else {
    console.log(dammiAnno + " non è un anno bisestile.");
}
console.log("Questo è anno con %100 == 0: " + typeof(dammiAnno %100 !== 0));