function validarCodigoPostal(cp) {
  // 5 dígitos, primeros dos entre 01 y 52
  const regex = /^(0[1-9]|[1-4]\d|5[0-2])\d{3}$/;
  return regex.test(cp);
}

// Ejemplo: validarCodigoPostal("28001") => true
// Ejemplo: validarCodigoPostal("99999") => false
console.log(`"28001" es un código postal válido: ${validarCodigoPostal("28001")}`);
console.log(`"99999" es un código postal válido: ${validarCodigoPostal("99999")}`);
