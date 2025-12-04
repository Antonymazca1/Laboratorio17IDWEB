function dividirAsyncPromise(a, b) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (b === 0) {
        reject(new Error("No se puede dividir entre cero"));
      } else {
        resolve(a / b);
      }
    }, 1500);
  });
}

function ejercicio15() {
  setOutput("out15", "Dividiendo 20 / 4 (promesa)...");
  dividirAsyncPromise(20, 4)
    .then((resultado) => {
      setOutput("out15", "Resultado: " + resultado);
    })
    .catch((error) => {
      setOutput("out15", "Error: " + error.message);
    });
}

function ejercicio15Error() {
  setOutput("out15", "Intentando dividir 20 / 0 (promesa)...");
  dividirAsyncPromise(20, 0)
    .then((resultado) => {
      setOutput("out15", "Resultado: " + resultado);
    })
    .catch((error) => {
      setOutput("out15", "Error: " + error.message);
    });
}