function validarEdad(edad) {
  const numero = Number(edad);
  if (isNaN(numero) || numero < 0) {
    throw new Error("Edad inválida");
  }
  return numero;
}

function ejercicio6() {
  setOutput("out6", "");
  const edadStr = prompt("Ingresa una edad para validar:");
  try {
    const edadValida = validarEdad(edadStr);
    setOutput("out6", "Edad válida: " + edadValida);
  } catch (e) {
    console.error(e);
    setOutput("out6", "Error: " + e.message);
  }
}