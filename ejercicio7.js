function ejercicio7() {
  setOutput("out7", "");
  try {
    let x = null;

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