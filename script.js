
function setOutput(id, text) {
  const el = document.getElementById(id);
  el.textContent = text;
}

function appendOutput(id, text) {
  const el = document.getElementById(id);
  el.textContent += text + "\n";
}

// ejer3
// Provocar un error de cualquier tipo e imprimimos su mensaje
function ejercicio3() {
  setOutput("out3", "");
  try {
    // Variable no definida que es ReferenceError
    console.log(variableQueNoExiste);
  } catch (e) {
    console.error(e);
    setOutput("out3", "Mensaje de error: " + e.message);
  }
}

// ejerc4
// SyntaxError usando JSONcon texto inválido
function ejercicio4() {
  setOutput("out4", "");
  try {
    const textoInvalido = "{nombre: 'Antony'}"; 
    JSON.parse(textoInvalido);
  } catch (e) {
    console.error(e);
    setOutput("out4", `name: ${e.name}\nmessage: ${e.message}`);
  }
}

// ejer5
// console.log genera un error (por variable no definida)
function ejercicio5() {
  setOutput("out5", "");
  try {
    console.log("Antes del error");
    console.log(noDefinida); // ReferenceError
  } catch (e) {
    console.error(e);
    appendOutput("out5", "falló");
  } finally {
    appendOutput("out5", "siempre se ejecuta");
  }
}

// ejer6
// validarEdad lanzar Edad inválida
function validarEdad(edad) {
  const numero = Number(edad);
  if (isNaN(numero) || numero < 0) {
    throw new Error("Edad inválida");
  }
  return numero;
}

function ejercicio6() {
  setOutput("out6", "");
  const edadStr = prompt("Ingresa una edad para validar:");
  try {
    const edadValida = validarEdad(edadStr);
    setOutput("out6", "Edad válida: " + edadValida);
  } catch (e) {
    console.error(e);
    setOutput("out6", "Error: " + e.message);
  }
}

// ejer7
// TypeError con instanceof
function ejercicio7() {
  setOutput("out7", "");
  try {
    let x = null;
    // Intentar acceder a propiedad de null => TypeError
    console.log(x.nombre);
  } catch (e) {
    console.error(e);
    if (e instanceof TypeError) {
      setOutput("out7", "Se produjo un TypeError: " + e.message);
    } else {
      setOutput("out7", "Se produjo un error de otro tipo: " + e.message);
    }
  }
}

// ejerc8
// Propagación de errores en 3 niveles
function nivel2() {
  try {
    // x no está definida => ReferenceError
    console.log(x);
  } catch (e) {
    // mensaje pedido en el enunciado
    console.log("Nivel 2 atrapó el error: " + e.message);
    appendOutput("out8", "Nivel 2 atrapó el error: " + e.message);
    throw e; // volver a lanzar
  }
}

function nivel1() {
  try {
    nivel2();
  } catch (e) {
    console.log("Nivel 1 recibió el error: " + e.message);
    appendOutput("out8", "Nivel 1 recibió el error: " + e.message);
    throw e; // volver a lanzar
  }
}

function ejercicio8() {
  setOutput("out8", "");
  try {
    nivel1();
  } catch (e) {
    console.log("ERROR FINAL capturado en el nivel superior: " + e.message);
    appendOutput("out8", "ERROR FINAL capturado en el nivel superior: " + e.message);
  }
}

// ejer9
// cargarMensaje espera 1s y llama callback("Mensaje cargado")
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

// ejerc10
// cargarUsuario(callback): espera 800-1500ms y devuelve objeto usuario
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

// 11
// dividirAsync(a,b,callback)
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

// 12
// procesarLista(arreglo, callbackFinal)
function procesarLista(lista, callbackFinal) {
  let procesados = 0;

  lista.forEach((numero) => 
    const tiempo = 500 + Math.floor(Math.random() * 1000); // 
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



// 13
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

// 14
// Ejercicio 10 con promesas (cargarUsuario)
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

// 15
// Ejercicio 11 con promesas (dividirAsync)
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


// Ejercicio 12 con promesas (procesarLista)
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

//16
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


//17
// cargarMensaje con async/await (usamos cargarMensajePromise)
async function ejercicio17() {
  setOutput("out17", "Esperando mensaje (async/await)...");
  try {
    const mensaje = await cargarMensajePromise();
    setOutput("out17", mensaje + " (async/await)");
  } catch (e) {
    setOutput("out17", "Error: " + e.message);
  }
}

// 18
// cargarUsuario con async/await (cargarUsuarioPromise)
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

// ejerc19
// dividirAsync con async/await (dividirAsyncPromise)
async function ejercicio19() {
  setOutput("out19", "Dividiendo 50 / 5 (async/await)...");
  try {
    const resultado = await dividirAsyncPromise(50, 5);
    setOutput("out19", "Resultado: " + resultado);
  } catch (e) {
    setOutput("out19", "Error: " + e.message);
  }
}

async function ejercicio19Error() {
  setOutput("out19", "Intentando dividir 50 / 0 (async/await)...");
  try {
    const resultado = await dividirAsyncPromise(50, 0);
    setOutput("out19", "Resultado: " + resultado);
  } catch (e) {
    setOutput("out19", "Error: " + e.message);
  }
}

// ejerc20
// procesarLista con async/await (procesarListaPromise)
async function ejercicio20() {
  setOutput("out20", "");
  const numeros = [100, 200, 300];
  try {
    const mensajeFinal = await procesarListaPromise(numeros);
    appendOutput("out20", mensajeFinal);
  } catch (e) {
    appendOutput("out20", "Error: " + e.message);
  }
}
