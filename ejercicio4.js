function ejercicio4() {
  setOutput("out4", "");
  try {
    const textoInvalido = "{nombre: 'Antony'}"; 
    JSON.parse(textoInvalido);
  } catch (e) {
    console.error(e);
    setOutput("out4", `name: ${e.name}\nmessage: ${e.message}`);
  }
}