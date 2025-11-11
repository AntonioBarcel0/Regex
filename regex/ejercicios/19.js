function extraerParametrosURL(url) {
  const params = {};
  // Expresión regular para encontrar pares clave=valor después de '?' o '&'
  const regex = /[?&]([^=#]+)=([^&#]*)/g;
  let match;
  while ((match = regex.exec(url))) {
    // Decodificar componentes de la URL por si contienen caracteres especiales
    params[decodeURIComponent(match[1])] = decodeURIComponent(match[2].replace(/\+/g, ' '));
  }
  return params;
}

// Ejemplo: extraerParametrosURL("http://example.com?id=123&nombre=Juan")
// => { id: "123", nombre: "Juan" }
const url = "http://example.com?id=123&nombre=Juan&origen=espa%C3%B1a";
console.log(`Parámetros de la URL:`, extraerParametrosURL(url));
