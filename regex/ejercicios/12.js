// Ejercicio 12: Validar formato de fecha DD/MM/YYYY
// Validar formato DD/MM/YYYY
  // Ejemplo: validarFecha("25/12/2024") => true
  // Ejemplo: validarFecha("2024-12-25") => false
function validarFecha(fecha) {
    return /^\d{2}\/\d{2}\/\d{4}/.test(fecha)
}

console.log(validarFecha("25/12/2014"))
console.log(validarFecha("25-12-2014"))
