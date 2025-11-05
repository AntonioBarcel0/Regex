// Ejercicio 8: Extraer hashtags de un tweet
// Extraer todas las palabras que empiecen con #
  // Ejemplo: extraerHashtags("Me encanta #JavaScript y #coding") 
  // => ["#JavaScript", "#coding"]
    
function extraerHashtags(tweet) {
    return tweet.match(/#\w+/g) || []
}

console.log(extraerHashtags("Me encanta #JavaScript y #coding"))