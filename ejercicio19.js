async function ejercicio19() {
  setOutput("out19", "Dividiendo 50 / 5 (async/await)...");
  try {
    const resultado = await dividirAsyncPromise(50, 5);
    setOutput("out19", "Resultado: " + resultado);
  } catch (e) {
    setOutput("out19", "Error: " + e.message);
  }
}

async function ejercicio19Error() {
  setOutput("out19", "Intentando dividir 50 / 0 (async/await)...");
  try {
    const resultado = await dividirAsyncPromise(50, 0);
    setOutput("out19", "Resultado: " + resultado);
  } catch (e) {
    setOutput("out19", "Error: " + e.message);
  }
}