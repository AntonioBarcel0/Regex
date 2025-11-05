// Ejercicio 9: Validar contraseña segura
// Al menos 8 caracteres, una mayúscula, una minúscula, un número
  // Ejemplo: validarPassword("Pass123word") => true
  // Ejemplo: validarPassword("password") => false
    
function validarPassword(password) {
    return /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/.test(password)
}

console.log(validarPassword("asd#asjd_alskJ23"))
console.log(validarPassword("asd#asjd_alskj23"))