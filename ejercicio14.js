function cargarUsuarioPromise() {
  return new Promise((resolve) => {
    const tiempo = 800 + Math.floor(Math.random() * 700);
    setTimeout(() => {
      resolve({ id: 1, nombre: "Juancito" });
    }, tiempo);
  });
}

function ejercicio14() {
  setOutput("out14", "Cargando usuario (promesa)...");
  cargarUsuarioPromise()
    .then((usuario) => {
      setOutput(
        "out14",
        `Usuario cargado: ${usuario.nombre} (ID: ${usuario.id})`
      );
    })
    .catch((error) => {
      setOutput("out14", "Error: " + error.message);
    });
}