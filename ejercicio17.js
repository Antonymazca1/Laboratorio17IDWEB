async function ejercicio17() {
  setOutput("out17", "Esperando mensaje (async/await)...");
  try {
    const mensaje = await cargarMensajePromise();
    setOutput("out17", mensaje + " (async/await)");
  } catch (e) {
    setOutput("out17", "Error: " + e.message);
  }
}