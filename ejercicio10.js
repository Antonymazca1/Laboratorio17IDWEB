function cargarUsuario(callback) {
  const tiempo = 800 + Math.floor(Math.random() * 700); // 800-1500 ms
  setTimeout(() => {
    const usuario = {
      id: 1,
      nombre: "Juancito"
    };
    callback(usuario);
  }, tiempo);
}

function ejercicio10() {
  setOutput("out10", "Cargando usuario...");
  cargarUsuario((usuario) => {
    setOutput(
      "out10",
      `Usuario cargado: ${usuario.nombre} (ID: ${usuario.id})`
    );
  });
}