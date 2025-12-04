function procesarListaPromise(lista) {
  return new Promise((resolve) => {
    let procesados = 0;
    lista.forEach((numero) => {
      const tiempo = 500 + Math.floor(Math.random() * 1000);
      setTimeout(() => {
        appendOutput("out16", "Procesando " + numero + "...");
        procesados++;
        if (procesados === lista.length) {
          resolve("Proceso completado (Promesa)");
        }
      }, tiempo);
    });
  });
}

function ejercicio16() {
  setOutput("out16", "");
  const numeros = [10, 20, 30, 40];
  procesarListaPromise(numeros)
    .then((mensajeFinal) => {
      appendOutput("out16", mensajeFinal);
    })
    .catch((error) => {
      appendOutput("out16", "Error: " + error.message);
    });
}
