async function ejercicio20() {
  setOutput("out20", "");
  const numeros = [100, 200, 300];
  try {
    const mensajeFinal = await procesarListaPromise(numeros);
    appendOutput("out20", mensajeFinal);
  } catch (e) {
    appendOutput("out20", "Error: " + e.message);
  }
}