const password = Number("3864207519")
  let NAME= prompt("Nombre  ")
  let contraseña = Number(prompt("digita tu contraseña para acceder a tu cuenta  "))
  if (
      password === contraseña
    ) { console.log("Bienvenido, "+ NAME )}
  else { console.log("acceso denegado, " + NAME) }
