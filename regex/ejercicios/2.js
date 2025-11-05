// Ejercicio 2: Contar cuántas vocales hay en un texto
// Implementar usando RegEx con flag 'g' e 'i'
  // Ejemplo: contarVocales("Hola Mundo") => 4

function contarVocales(texto) {
    const matches = texto.match(/[aeiou]/gi)
return matches ? matches.length : 0;
}

console.log(contarVocales("Hola mundo"))