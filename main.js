

 function Servicio(){

    let opcion

    do {opcion = parseInt(prompt("ingrese una opcion:\n 1- baño \n 2- limpieza de oidos \n 3- corte de uñas \n 4- salir"))
     
          switch (opcion) {
      case 1:
        console.log("Servicio de baño")
        return
      case 2:
        console.log("Servicio de limpieza de oidos")
        return
      case 3:
        alert("Servicio de corte de uñas")
        return
      case 4:
        alert("volviendo al menu anterior")
        return
      default:
        alert("Opción incorrecta, intenta de nuevo")
            }  

    } while (opcion !== 4)
    
}
   
    const clientes = []
    
function agendar(){

    
clientes.push(prompt("Ingresa el nombre de tu mascota"))

console.log(clientes)
alert("Cita asignada")

}


function eliminar(){

    clientes.pop()
    for(const cliente of clientes)
    
    console.log(clientes)

alert("Cita Cancelada")
}

let menu = parseInt(prompt("ingrese una opcion:\n 1- Servicio \n 2- Agendar \n 3- Cancelar cita \n 4- salir"))

while (menu !== 4) {

    switch (menu) {

        case 1:
            Servicio()
            break

        case 2:
            agendar()
            break

            case 3:
                eliminar()
                break

            case 4:
                salir()

    }

     menu = parseInt(prompt("ingrese una opcion:\n 1- Servicio \n 2- Agendar \n 3- Cancelar cita \n 4- salir"))

}
 
alert("Gracias, Vuelve pronto")