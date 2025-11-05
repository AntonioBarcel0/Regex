// Ejercicio 3: Verificar si un string empieza con mayúscula
// Implementar usando RegEx
  // Ejemplo: empiezaConMayuscula("Hola") => true
  // Ejemplo: empiezaConMayuscula("hola") => false

function empiezaConMayuscula(texto) {
    return /^[A-Z]/.test(texto);
}

console.log(empiezaConMayuscula("hola"))
console.log(empiezaConMayuscula("Hola"))
