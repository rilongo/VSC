/* let x =5
let y=10
let ver=x>y?"x è maggiore di y":"x è minore di y"
console.log(ver)
arr=[0,1,2,3,4,5,6,7,8,9]
let redux=arr.reduce((acc,val)=>acc>val?acc:val,0)
console.log(redux)

let misto=[1,"ciao",true,3.14,"003"]
let diviso=misto.filter(val=>typeof val==="number")
let diviso2=misto.filter(val=>typeof val!=="number")
console.log(diviso)
console.log(diviso2) */
const nome="RICCARDO RICCARDO"
//console.log(nome.slice(3))
//console.log(nome.indexOf("ARDO"))
let count=0
let pos=nome.indexOf("C")
console.log(pos)
while (pos !==-1) {
    count++
    pos=nome.indexOf("C",pos+1)
}
console.log("Il numero di volte che ARDO appare è: " + count)

console.log("Riccardo".charAt(3)) //R
console.log("Riccardo"[1])
nom="RICCARDO RICCARDO";
console.log(nom.at(1))