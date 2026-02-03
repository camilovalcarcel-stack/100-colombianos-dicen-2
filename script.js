// ELEMENTOS
const btnInicio = document.getElementById("btnInicio");
const intro = document.getElementById("intro");
const juego = document.getElementById("juego");
const final = document.getElementById("final");
const video = document.getElementById("videoIntro");
const btnRespuesta = document.getElementById("btnRespuesta");
const btnSiguiente = document.getElementById("btnSiguiente");
const tablero = document.getElementById("tablero");
const textoPregunta = document.getElementById("pregunta");
const btnPantalla = document.getElementById("btnPantalla");

// AUDIO
const musica = document.getElementById("musicaFondo");
const sonidoAcierto = document.getElementById("sonidoAcierto");
musica.volume = 0.35;
sonidoAcierto.volume = 0.7;

let musicaIniciada = false;

// BANCO DE PREGUNTAS (4)
let tiempo = 60;
let intervalo = null;

const preguntas = [
  {
    pregunta: "¿What foods did the Indigenous people already grow??",
    respuestas: [
      { texto: "corn", puntos: 20 },
      { texto: "cassava", puntos: 20 },
      { texto: "yam", puntos: 15 },
      { texto: "sweet potato", puntos: 15 },
      { texto: "beans", puntos: 15 },
      { texto: "cocoa", puntos: 15 }
    ]
  },
  {
    pregunta: "¿What foods did the Spanish bring??",
    respuestas: [
      { texto: "rice", puntos: 20 },
      { texto: "wheat", puntos: 20 },
      { texto: "livestock ", puntos: 15 },
      { texto: "garlic", puntos: 15 },
      { texto: "onion", puntos: 15 },
      { texto: "oil", puntos: 15 }
    ]
  },
  {
    pregunta: "¿What did the Africans bring??",
    respuestas: [
      { texto: "plantain", puntos: 20 },
      { texto: "coconut", puntos: 20 },
      { texto: "African yam", puntos: 15 },
      { texto: "ways of cooking food", puntos: 15 },
      { texto: "rhythm", puntos: 15 },
      { texto: "forced labor", puntos: 15 }
    ]
  },
  {
    pregunta: "¿What is identity?",
    respuestas: [
      { texto: "Cultura", puntos: 20 },
      { texto: "Identidad", puntos: 20 },
      { texto: "traditions", puntos: 20 },
      { texto: "belonging", puntos: 20 },
      { texto: "Our history", puntos: 20 },
      { texto: "", puntos: 0 }
    ]
  }
];

let preguntaActual = 0;
let indiceRespuesta = 0;

// FUNCIONES
function cargarPregunta() {
  textoPregunta.textContent = preguntas[preguntaActual].pregunta;
  tablero.innerHTML = "";
  indiceRespuesta = 0;

  iniciarTemporizador(); // ⏱️ AQUÍ VA
}
function iniciarTemporizador() {
  clearInterval(intervalo);
  tiempo = 60;

  const reloj = document.getElementById("temporizador");
  reloj.textContent = "⏱️ 01:00";

  intervalo = setInterval(() => {
    tiempo--;

    let segundos = tiempo < 10 ? "0" + tiempo : tiempo;
    reloj.textContent = `⏱️ 00:${segundos}`;

    if (tiempo <= 10) {
      reloj.style.color = "yellow";
      reloj.style.boxShadow = "0 0 20px yellow";
    }

    if (tiempo <= 0) {
      clearInterval(intervalo);
      reloj.textContent = "⛔ TIEMPO!";
      bloquearRespuestas();
    }
  }, 1000);
}
function bloquearRespuestas() {
  document.querySelectorAll(".respuesta").forEach(r => {
    r.style.pointerEvents = "none";
    r.style.opacity = "0.5";
  });
}

// INICIO
btnInicio.addEventListener("click", () => {
  intro.style.display = "none";
  juego.style.display = "block";

  video.pause();
  video.muted = true;

  if (!musicaIniciada) {
    musica.play();
    musicaIniciada = true;
  }

  cargarPregunta();
});

// MOSTRAR RESPUESTA
btnRespuesta.addEventListener("click", () => {
  const respuestas = preguntas[preguntaActual].respuestas;
  if (indiceRespuesta >= respuestas.length) return;

  const card = document.createElement("div");
  card.className = "card";

  card.innerHTML = `
    <div class="card-inner">
      <div class="card-front">Respuesta ${indiceRespuesta + 1}</div>
      <div class="card-back">
        <div>${respuestas[indiceRespuesta].texto}</div>
        <div class="puntos">${respuestas[indiceRespuesta].puntos} pts</div>
      </div>
    </div>
  `;

  tablero.appendChild(card);

  setTimeout(() => {
    card.classList.add("flipped");
    sonidoAcierto.currentTime = 0;
    sonidoAcierto.play();
  }, 300);

  indiceRespuesta++;
});

// SIGUIENTE PREGUNTA
btnSiguiente.addEventListener("click", () => {
  if (preguntaActual < preguntas.length - 1) {
    preguntaActual++;
    cargarPregunta();
  } else {
    juego.style.display = "none";
    final.style.display = "block";
  }
});
// PANTALLA COMPLETA (VERSIÓN ROBUSTA)
btnPantalla.addEventListener("click", () => {
  if (!document.fullscreenElement) {
    document.body.requestFullscreen().then(() => {
      btnPantalla.textContent = "⛶ Salir de pantalla completa";
    }).catch(err => {
      alert("Tu navegador bloqueó la pantalla completa");
      console.error(err);
    });
  } else {
    document.exitFullscreen();
    btnPantalla.textContent = "⛶ Pantalla completa";
  }
});
