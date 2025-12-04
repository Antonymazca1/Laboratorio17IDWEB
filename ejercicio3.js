function ejercicio3() {
  setOutput("out3", "");
  try {
   
    console.log(variableQueNoExiste);
  } catch (e) {
    console.error(e);
    setOutput("out3", "Mensaje de error: " + e.message);
  }
}