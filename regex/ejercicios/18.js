function validarHora(hora) {
  // Validar formato 00:00 a 23:59
  const regex = /^([01]\d|2[0-3]):([0-5]\d)$/;
  return regex.test(hora);
}

// Ejemplo: validarHora("14:30") => true
// Ejemplo: validarHora("25:00") => false
console.log(`"14:30" es una hora válida: ${validarHora("14:30")}`);
console.log(`"25:00" es una hora válida: ${validarHora("25:00")}`);
