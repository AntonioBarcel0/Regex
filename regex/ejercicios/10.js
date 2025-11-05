// Ejercicio 10: Censurar palabras prohibidas
// Reemplazar palabras prohibidas por asteriscos
  // Ejemplo: censurarPalabras("esto es malo", ["malo"]) 
  // => "esto es ****"
    
function censurarPalabras(texto, palabrasProhibidas) {
    let resultado = texto
    palabrasProhibidas.forEach(palabra => {
        const regex = new RegExp(palabra, 'gi')
        resultado = resultado.replace(regex, '*'.repeat(palabra.length))
    });
    return resultado
}

console.log(censurarPalabras("Esto es malisimo", ["malisimo"]))
console.log(censurarPalabras("Esto es malisimo", ["malo"]))
console.log(censurarPalabras("Esto es malisimo", ["mal"]))