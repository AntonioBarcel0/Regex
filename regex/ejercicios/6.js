// Ejercicio 6: Validar formato de email básico
// Validar formato usuario@dominio.com
  // Ejemplo: validarEmail("juan@gmail.com") => true
  // Ejemplo: validarEmail("juan@gmail") => false

function validarEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
}

console.log(validarEmail("juan@gmail.com"))
console.log(validarEmail("juan@gmailcom"))