console.log(`  
     .========.    
   /   _  _   \\   
  |   | \\|_)   |    Prize Ladder *|LEGACY CLASSICS
  |   |_/|     |  
   \\          /   
    \`========´    `);

let DP=Number(prompt("//0|¿ Cuántos puntos tienes ?|250//  " ))
if (DP>=200) {
    console.log("Ficha una leyenda( alguien retirado)  ")
    let Classic= prompt("a quien fichas")
    console.log("fichaste a  "+ Classic)
} else if (DP>=150&&DP<=199) {
console.log("puedes fichar un jugador excepcional")
let legendary=prompt("ficha a un jugador top  ")
console.log("fichas a"+ legendary)
}
else if (DP>=100&&DP<=149) {
console.log("puedes fichar a un jugador bueno")
let rare=prompt("ficha a un jugador talentoso  ")
console.log("fichas a "+ rare)
}
else if (DP>=50&&DP<=99) {
console.log("obtienes 5 entrenadores de fisico y 5 de tecnica")    
} else if (DP<=49&&DP>=1) {
console.log("obtuviste 500 monedas")
}
else{
 console.log("sin recompensas")   
}
