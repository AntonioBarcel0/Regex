// Ejercicio 11: Extraer URLs de un texto
// Extraer todas las URLs (http:// o https://)
  // Ejemplo: extraerURLs("Visita https://google.com y http://github.com")
  // => ["https://google.com", "http://github.com"]
function extraerURLs(texto) {
    return texto.match(/https?:\/\/[^\s]+/g) || []
}

console.log(extraerURLs("Visita https://google.com y http://github.com"))