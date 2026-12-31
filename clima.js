const url = "https://api.open-meteo.com/v1/forecast"
  + "?latitude=-0.18&longitude=-78.47"
  + "&current=temperature_2m,precipitation";

const boton = document.getElementById("boton");
const resultado = document.getElementById("resultado");

async function consultarClima() {
  resultado.textContent = "Consultando…";

  try {
    const respuesta = await fetch(url);
    if (!respuesta.ok) {
      throw new Error("La API respondió " + respuesta.status);
    }
    const datos = await respuesta.json();

    const grados = datos.current.temperature_2m;
    const lluvia = datos.current.precipitation;

    const consejo = lluvia > 0 ? "Lleva paraguas ☔" : "No hace falta 😎";
    resultado.textContent = `${grados} °C · ${consejo}`;
  } catch (error) {
    resultado.textContent = "No pude consultar el clima. Intenta otra vez.";
    console.error(error);
  }
}

boton.addEventListener("click", consultarClima);
