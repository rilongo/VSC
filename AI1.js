// console.log(typeof(null));
// console.log(5 + "5");
// console.log("ciao" - "5");
// console.log("5" * 5);
// console.log("5" / 5);
//if("") ? console.log("mai") : console.log("if è falso e genero questa seconda stringa");     // stringa vuota → false
// if("ciao") ? console.log("ok") : console.log("if è falso");  // stringa non vuota → true
// if (0) console.log("no");       // 0 → false
// if (1) console.log("sì");       // 1 → true
//  if(undefined ? console.log("ok") : console.log("if è falso"));  // stringa non vuota
//  if(null) console.log("no"): console.log("altro risultato");       // null → false

//  console.log(saluta("Riccardo")); // ❌ Errore

// //const saluta =
// const saluta=function(nome) {
//   return "Ciao " + nome;
// };
// console.log(x);
// var x = 10;

// const saluta = (nome) => "Ciao " + nome;
// console.log(saluta("Riccardo"));

// console.log(saluta("Riccardo"));
// function saluta(nome) {
//   return "Ciao " + nome;
// };
// console.log(saluta("io sono Riccardo Cuor di leone"),"\n","Riccardo del grande");

// function esegui(fn) {
//   fn(); // esegue la funzione ricevuta
// }

// function saluta() {
//   console.log("Ciao dal Dojo");
// }

// esegui(saluta); // Passa la funzione 'saluta' come argomento a 'esegui'
// console.log(saluta);
// console.log(saluta());

// setTimeout(() => {
//   console.log("Ciao dopo 2 secondi");
// }, 2000);
// const tempo=setTimeout(() => console.log("Ciao dopo 1 secondo, da parte mia"), 1000);
// console.log(tempo);


// const id = setTimeout(() => console.log("Esecuzione!"), 2000);

// console.log("ID del timer:", id);

//clearTimeout(id); // cancella il timer

// const promessa = new Promise((resolve, reject) => {
//  try {
//    resolve("Promessa risolta con successo!");
//   } catch (error) {
//     reject("Promessa rifiutata: " + error);
//   }
// });
// const promessa = new Promise((resolve, reject) => {
//   // operazione asincrona
//   resolve("Tutto ok!");
// });
// promessa
// .then((result) => console.log(result)) // "Tutto ok!"
// .catch((err) => console.error(err)); // Non viene chiamato, perché la promessa è stata risolta con successo
const promessa = new Promise((resolve, reject) => {
  const ok = Math.random() > 0.5;

  (ok ? resolve : reject)(ok ? "Dati ricevuti!" : "Errore di rete");
  //   resolve("Dati ricevuti!");
  // } else {
  //   reject("Errore di rete");
  // }
});
promessa
  .then((result) => console.log(result)) // "Dati ricevuti!" se ok è true
  .catch((err) => console.error(err)); // "Errore di rete" se ok è false
