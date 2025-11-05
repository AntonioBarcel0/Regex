// Ejercicio 4: Extraer todos los números de un texto
// Implementar usando match()
  // Ejemplo: extraerNumeros("Tengo 2 gatos y 3 perros") => ["2", "3"]

function extraerNumeros(texto) {
    return texto.match(/\d+/g) || []
}

console.log(extraerNumeros("Tengo 2 gatos y 3 perros"))
console.log(extraerNumeros("Tengo "))