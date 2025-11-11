function validarNIF(nif) {
  // Validar formato: 8 dígitos + letra o letra + 7 dígitos + letra
  const regex = /^((\d{8})|([XYZ]\d{7}))[A-Z]$/i;
  return regex.test(nif);
}

// Ejemplo: validarNIF("12345678Z") => true
// Ejemplo: validarNIF("X1234567L") => true (NIE)
console.log(`"12345678Z" es un NIF/NIE válido: ${validarNIF("12345678Z")}`);
console.log(`"X1234567L" es un NIF/NIE válido: ${validarNIF("X1234567L")}`);
console.log(`"1234567Z" es un NIF/NIE válido: ${validarNIF("1234567Z")}`);
