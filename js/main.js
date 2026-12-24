// Cotizador en consola - Js dia 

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