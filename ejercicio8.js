function nivel2() {
  try {
    console.log(x);
  } catch (e) {

    console.log("Nivel 2 atrapó el error: " + e.message);
    appendOutput("out8", "Nivel 2 atrapó el error: " + e.message);
    throw e; // pora que se vuelva a lanzar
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