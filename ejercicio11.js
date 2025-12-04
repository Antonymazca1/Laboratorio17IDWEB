function dividirAsync(a, b, callback) {
  setTimeout(() => {
    if (b === 0) {
      callback(new Error("No se puede dividir entre cero"), null);
    } else {
      callback(null, a / b);
    }
  }, 1500);
}

function ejercicio11() {
  setOutput("out11", "Dividiendo 10 / 2...");
  dividirAsync(10, 2, (error, resultado) => {
    if (error) {
      setOutput("out11", "Error: " + error.message);
    } else {
      setOutput("out11", "Resultado: " + resultado);
    }
  });
}

function ejercicio11Error() {
  setOutput("out11", "Intentando dividir 10 / 0...");
  dividirAsync(10, 0, (error, resultado) => {
    if (error) {
      setOutput("out11", "Error: " + error.message);
    } else {
      setOutput("out11", "Resultado: " + resultado);
    }
  });
}