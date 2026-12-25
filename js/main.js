// Cotizador en consola - Js dia 1

const tarifaUrbanaHora = 10000;
const tarifaUrbanaMedioDia = 30000;
const tarifaUrbanaDiaCompleto = 50000;

const tarifaMontanaHora = 15000;
const tarifaMontanaMedioDia = 45000;
const tarifaMontanaDiaCompleto = 70000;

const tarifaElectricaHora = 25000;
const tarifaElectricaMedioDia = 70000;
const tarifaElectricaDiaCompleto = 110000;

// caso de ejemplo
let cantidad = 2
console.log(`Simulación de ejemplo de cotización`)
console.log(`Tipo: Tarifa Electrica - Medio Dia (4h) | Valor : ${tarifaElectricaMedioDia} | Cantidad Bicicletas : ${cantidad}`)
console.log(`Total cotización: ${cantidad * tarifaElectricaMedioDia} COP`)

console.table([
    {
        bicicleta: "Urbana",
        hora: tarifaUrbanaHora,
        medioDia: tarifaUrbanaMedioDia,
        diaCompleto: tarifaUrbanaDiaCompleto
    },
    {
        bicicleta: "Montaña",
        hora: tarifaMontanaHora,
        medioDia: tarifaMontanaMedioDia,
        diaCompleto: tarifaMontanaDiaCompleto
    },
    {
        bicicleta: "Eléctrica",
        hora: tarifaElectricaHora,
        medioDia: tarifaElectricaMedioDia,
        diaCompleto: tarifaElectricaDiaCompleto
    }
]);

// Cotizador interactivo

const usuarioDeseaCotizar = confirm('Deseas iniciar una cotizacion interactiva ?')

function pedir(mensaje) {
    const respuesta = prompt(mensaje + " (o escribe 'salir')");
    if (respuesta === null) return "salir"; 
    return respuesta.trim().toLowerCase();
}

if (usuarioDeseaCotizar) {
    const opciones = ["1", "2", "3"];
    const dias = ["lunes", "martes", "miércoles", "miercoles", "jueves", "viernes", "sábado", "sabado", "domingo"];
    let tipoBicicletaUsuario, tipoPlanUsuario, cantidadUsuario, diaUsuario;
    let datosInvalidos = false;

    do {
        tipoBicicletaUsuario = pedir("Tipo de bicicleta (1 Urbana | 2 Montaña | 3 Eléctrica):");
        if (tipoBicicletaUsuario === "salir") break;

        tipoPlanUsuario = pedir("Ingresa el plan deseado (1, 2 o 3):");
        if (tipoPlanUsuario === "salir") break;

        cantidadUsuario = pedir("Ingresa la cantidad deseada:");
        if (cantidadUsuario === "salir") break;
        const cantidad = Number(cantidadUsuario)
        const cantidadInvalida = Number.isNaN(cantidad) || cantidad < 1

        diaUsuario = pedir("Escribe el día de la cotización:");
        if (diaUsuario === "salir") break;

        datosInvalidos =
            !opciones.includes(tipoBicicletaUsuario) ||
            !opciones.includes(tipoPlanUsuario) ||
            cantidadInvalida ||
            !dias.includes(diaUsuario) ;

        if (datosInvalidos){
            alert("Hay datos inválidos, intenta de nuevo.");
            console.warn("Entrada invalida")
            continue
        }

        let precio;

        switch (tipoBicicletaUsuario) {
            case "1": 
                switch (tipoPlanUsuario) {
                    case "1": precio = 10000; break;
                    case "2": precio = 30000; break;
                    case "3": precio = 50000; break;
                }
                break;
            case "2":
                switch (tipoPlanUsuario) {
                    case "1": precio = 15000; break;
                    case "2": precio = 45000; break;
                    case "3": precio = 70000; break;
                }
                break;
            case "3":
                switch (tipoPlanUsuario) {
                    case "1": precio = 25000; break;
                    case "2": precio = 70000; break;
                    case "3": precio = 110000; break;
                }
                break;
        }

        let total = 0 
        if(tipoBicicletaUsuario === "1" && diaUsuario === "martes"){
            let subTotal = cantidad * precio
            total = Math.ceil(cantidad / 2) * precio
            console.info("Has aplicado a un descuento de 2x1!")
            console.info(`Subtotal: ${subTotal}`)
            console.info(`Promoción: 2x1`)
            console.info(`Total: ${total}`)
            alert(`
                Total para esta cotización: 
                Subtotal: ${subTotal}
                Descuento: 2x1 
                Total: ${total} 
                `)
        }else if(tipoBicicletaUsuario === "3" && (diaUsuario === "lunes" || "martes" || "miercoles" || "jueves")){
            let subTotal = cantidad * precio
            let descuento = total * (20 / 100)
            total = subTotal - descuento
            console.info("Has aplicado a un descuento del 20%")
            console.info(`Subtotal: ${subTotal}`)
            console.info(`Promoción: Descuento del 20% `)
            console.info(`Total: ${total}`)
            alert(`
                Total para esta cotización: 
                Subtotal: ${subTotal}
                Promoción: Descuento del 20%
                Total: ${total} 
                `)
        }
    } while (true);

    if ([tipoBicicletaUsuario, tipoPlanUsuario, cantidadUsuario, diaUsuario].includes("salir")) {
        console.warn("Cotización cancelada por el usuario");
    } else {
        console.log("Cotización completada");
    }
}