function procesarLista(lista, callbackFinal) {
  let procesados = 0;

  lista.forEach((numero) => {
    const tiempo = 500 + Math.floor(Math.random() * 1000); 
    setTimeout(() => {
      appendOutput("out12", "Procesando " + numero + "...");
      procesados++;
      if (procesados === lista.length) {
        callbackFinal("Proceso completado");
      }
    }, tiempo);
  });
}

function ejercicio12() {
  setOutput("out12", "");
  const numeros = [1, 2, 3, 4, 5];
  procesarLista(numeros, (mensajeFinal) => {
    appendOutput("out12", mensajeFinal);
  });
}
