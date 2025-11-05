// Ejercicio 14: Extraer nombres de usuario de menciones
// Extraer @usuario (letras, números, guiones bajos)
  // Ejemplo: extraerMenciones("Hola @juan_23 y @maria") 
  // => ["juan_23", "maria"]
function extraerMenciones(texto) {
    const matches = texto.match(/@([\w_]+)/g)
    return matches ? matches.map(m => m.substring(1)) : []
}

console.log(extraerMenciones("Hola @juan_23 y @maria"))