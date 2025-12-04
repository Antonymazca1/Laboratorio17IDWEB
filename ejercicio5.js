function ejercicio5() {
  setOutput("out5", "");
  try {
    console.log("Antes del error");
    console.log(noDefinida); 
  } catch (e) {
    console.error(e);
    appendOutput("out5", "falló");
  } finally {
    appendOutput("out5", "siempre se ejecuta");
  }
}