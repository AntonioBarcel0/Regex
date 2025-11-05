// Ejercicio 1: Validar si un string contiene solo números
  // Implementar usando RegEx
  // Ejemplo: soloNumeros("12345") => true
  // Ejemplo: soloNumeros("123a45") => false

function soloNumeros(texto) {
  return /^\d+$/.test(texto);
}

console.log(soloNumeros("12345"))
console.log(soloNumeros("12a345"))