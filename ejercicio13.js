function cargarMensajePromise() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve("Mensaje cargado (Promesa)");
    }, 1000);
  });
}

function ejercicio13() {
  setOutput("out13", "Esperando mensaje (promesa)...");
  cargarMensajePromise()
    .then((mensaje) => {
      setOutput("out13", mensaje);
    })
    .catch((error) => {
      setOutput("out13", "Error: " + error.message);
    });
}