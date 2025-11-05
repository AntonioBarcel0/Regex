// Ejercicio 7: Validar formato de teléfono español
// Validar formato: 9 dígitos o +34 seguido de 9 dígitos
  // Ejemplo: validarTelefonoES("612345678") => true
  // Ejemplo: validarTelefonoES("+34612345678") => true

function validarTelefonoES(telefono) {
    return /^(\+34)?[6-7]\d{8}$/.test(telefono)
}

console.log(validarTelefonoES("651256262"))
console.log(validarTelefonoES("+34651256262"))
console.log(validarTelefonoES("+34651256"))