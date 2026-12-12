onsole.log ("                  medallas")
  let prize=Number(prompt("numero 0 a 100"))
  if (prize>=100) {
  console.log("medalla de oro")
    } else if(prize>=60&&prize<=99) {
  console.log("plata,casi ")
  } else if (prize>=30&&prize<=59) {
  console.log("bronce, casi quedas segundo")
} else {
  console.log("Esfuerzate más")
}
