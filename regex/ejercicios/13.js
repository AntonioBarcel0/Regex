// Ejercicio 13: Validar formato de tarjeta de crédito
// Validar 16 dígitos, opcionalmente separados por espacios o guiones
  // Ejemplo: validarTarjeta("1234-5678-9012-3456") => true
  // Ejemplo: validarTarjeta("1234 5678 9012 3456") => true
function validarTarjeta(numero) {
    return /^(\d{4})([ -]?)\d{4}\2\d{4}\2\d{4}$/.test(numero)
}

console.log(validarTarjeta("1234-5678-9012-3456"))
console.log(validarTarjeta("1234 5678 9012 3456"))
console.log(validarTarjeta("1234567890123456"))