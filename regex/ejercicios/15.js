// Ejercicio 15: Convertir texto a camelCase
// Convertir "hola mundo feliz" a "holaMundoFeliz"
  // Pista: usar replace con función callback
function toCamelCase(texto) {
    return texto.replace(/\s+(\w)/g, (match, letra) => letra.toUpperCase())
}

console.log(toCamelCase("Hola Mundo Feliz"))
console.log(toCamelCase("hola mundo feliz"))