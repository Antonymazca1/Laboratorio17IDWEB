function cargarMensaje(callback) {
  setTimeout(() => {
    callback("Mensaje cargado");
  }, 1000);
}

function ejercicio9() {
  setOutput("out9", "Esperando mensaje...");
  cargarMensaje((mensaje) => {
    setOutput("out9", mensaje);
  });
}
