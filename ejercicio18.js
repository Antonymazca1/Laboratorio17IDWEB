async function ejercicio18() {
  setOutput("out18", "Cargando usuario (async/await)...");
  try {
    const usuario = await cargarUsuarioPromise();
    setOutput(
      "out18",
      `Usuario cargado: ${usuario.nombre} (ID: ${usuario.id}) [async/await]`
    );
  } catch (e) {
    setOutput("out18", "Error: " + e.message);
  }
}