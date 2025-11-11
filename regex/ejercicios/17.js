function extraerTextoHTML(html) {
  // Eliminar todas las etiquetas HTML
  const regex = /<[^>]+>/g;
  return html.replace(regex, "");
}

// Ejemplo: extraerTextoHTML("<p>Hola <b>mundo</b></p>") => "Hola mundo"
console.log(`Texto extraído: ${extraerTextoHTML("<p>Hola <b>mundo</b></p>")}`);
