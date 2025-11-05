// Ejercicio 5: Reemplazar espacios por guiones
// Implementar usando replace()
  // Ejemplo: espaciosAGuiones("hola mundo") => "hola-mundo"

function espaciosAGuiones(texto) {
    return texto.replace(/\s+/g, '-')
}

console.log(espaciosAGuiones("hola mundo"))