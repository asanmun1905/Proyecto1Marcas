let victorias = 0;
let derrotas = 0;
let empates = 0;

const JUGADAS = {
  piedra: "🪨",
  papel: "📄",
  tijera: "✂️",
  lagarto: "🦎",
  spock: "🖖",
};

/** 
 * @brief Inicializa el juego configurando los elementos, estados y eventos necesarios. 
 * 
 * Esta función prepara todo lo necesario para que el juego pueda comenzar, 
 * incluyendo la configuración de la interfaz, los valores iniciales de los 
 * jugadores y la vinculación de eventos a los controles. 
 * 
 * @return {void} No devuelve ningún valor. 
 */ 
function inicializarJuego() {
  // Efecto de carga inicial suave
  setTimeout(() => {
    const contenedor = document.querySelector("main");
    if (contenedor) contenedor.style.opacity = "1";
  }, 100);

  const botonesJugada = document.querySelectorAll(".boton-eleccion-jugada");
  botonesJugada.forEach((boton) => {
    boton.addEventListener("click", () => {
      const eleccion = boton.getAttribute("data-jugada");
      jugar(eleccion);
    });
  });

  // Eventos para botones opcionales
  const btnReiniciar = document.getElementById("btn-reiniciar");
  if (btnReiniciar) {
    btnReiniciar.addEventListener("click", resetearJuego);
  }

  const btnReglas = document.getElementById("btn-reglas");
  if (btnReglas) {
    btnReglas.addEventListener("click", mostrarReglas);
  }

  const btnCerrarReglas = document.getElementById("btn-cerrar-reglas");
  if (btnCerrarReglas) {
    btnCerrarReglas.addEventListener("click", ocultarReglas);
  }

  const modalReglas = document.getElementById("reglas");
  if (modalReglas) {
    modalReglas.addEventListener("click", (e) => {
      // Cierra el modal si se hace clic fuera del contenido
      if (e.target === modalReglas) {
        ocultarReglas();
      }
    });
  }

  inicializarTooltips();

  /** 
   * @brief Maneja las pulsaciones de teclas para jugar o reiniciar el juego. 
   * 
   * Este listener escucha los eventos de teclado (`keydown`) y realiza las siguientes acciones: 
   * - Asocia las teclas numéricas '1' a '5' a las elecciones del juego: "piedra", "papel", "tijera", "lagarto" 
   * o "spock". 
   * - La tecla 'r' reinicia el juego. 
   * - La tecla 's' muestra las reglas del juego. 
   * 
   * @param {KeyboardEvent} event - El evento de pulsación de tecla. 
   */ 
  document.addEventListener("keydown", (e) => {
    switch (e.key.toLowerCase()) {
      case "1":
        jugar("piedra");
        break;
      case "2":
        jugar("papel");
        break;
      case "3":
        jugar("tijera");
        break;
      case "4":
        jugar("lagarto");
        break;
      case "5":
        jugar("spock");
        break;
      case "r":
        resetearJuego();
        break;
      case "s":
        mostrarReglas();
        break;
    }
  });
}

/** 
 * @brief Ejecuta una ronda del juego con la elección del usuario. 
 * 
 * Esta función realiza los siguientes pasos: 
 * 1. Reinicia los displays del juego. 
 * 2. Genera la elección de la CPU de forma aleatoria. 
 * 3. Muestra la elección del usuario y de la CPU con animaciones. 
 * 4. Calcula el resultado de la ronda. 
 * 5. Muestra el resultado y actualiza los contadores correspondientes. 
 * 
 * @param {string} eleccionUsuario - La elección realizada por el usuario (por ejemplo: "piedra", "papel", 
 * "tijera"...). 
 * @return {void} No devuelve ningún valor. 
 */ 
function jugar(eleccionUsuario) {
  try {
    reiniciarDisplays();

    setTimeout(() => {
      const eleccionCPU = obtenerEleccionCPU();
      mostrarEleccion("display-jugador", eleccionUsuario, true);

      setTimeout(() => {
        mostrarEleccion("display-cpu", eleccionCPU, false);

        const resultado = calcularResultadoJugada(eleccionUsuario, eleccionCPU);
        mostrarResultadoJugada(resultado, eleccionUsuario, eleccionCPU);
      }, 600);
    }, 100);
  } catch (error) {
    console.error("Error durante la jugada:", error);
  }
}

/** 
 * @brief Genera aleatoriamente la elección de la CPU. 
 * 
 * Esta función selecciona una opción al azar entre las disponibles y la devuelve. 
 * 
 * @return {string} La elección de la CPU (por ejemplo: "piedra", "papel" o "tijera"...). 
 */ 
function obtenerEleccionCPU() {
  const opciones = ["piedra", "papel", "tijera", "lagarto", "spock"];
  const indiceAleatorio = Math.floor(Math.random() * opciones.length);
  return opciones[indiceAleatorio];
}

/** 
 * @brief Muestra la elección de un jugador (jugador humano o CPU) en un display con icono y texto. 
 * 
 * Esta función limpia el contenido del display, aplica la clase 
 * para animación/estilo y agrega los elementos que representan 
 * la jugada seleccionada (emoji y texto) del jugador indicado. 
 * 
 * @param {HTMLElement} display - El contenedor donde se mostrará la elección. 
 * @param {string} eleccion - La clave de la elección (por ejemplo: "piedra", "papel", "tijera"...). 
 * @param {string} jugador - Nombre del jugador que realizó la elección (por ejemplo: "JUGADOR" o "CPU"). 
 * @return {void} No devuelve ningún valor. 
 */ 
function mostrarEleccion(displayId, eleccion, esJugador) {
  const contenedor = document.getElementById(displayId);
  if (!contenedor) return;

  contenedor.innerHTML = "";
  contenedor.classList.add("active");

  const icono = document.createElement("span");
  icono.classList.add("icono-jugada-grande");
  icono.textContent = JUGADAS[eleccion];

  const texto = document.createElement("span");
  texto.classList.add("texto-jugada");
  texto.textContent = eleccion.charAt(0).toUpperCase() + eleccion.slice(1);

  contenedor.appendChild(icono);
  contenedor.appendChild(texto);
}

/** 
 * @brief Reinicia los displays del juego a su estado inicial. 
 * 
 * Esta función restablece el contenido de los displays del usuario y de la CPU, 
 * elimina cualquier clase de animación activa y restablece el mensaje de resultado 
 * al texto predeterminado "¡Batalla!". 
 * 
 * @return {void} No devuelve ningún valor. 
 */ 
function reiniciarDisplays() {
  const displays = ["display-jugador", "display-cpu"];

  displays.forEach((id) => {
    const d = document.getElementById(id);
    if (d) {
      d.innerHTML = '<span class="placeholder">?</span>';
      d.classList.remove("active");
    }
  });

  const mensajeDiv = document.getElementById("mensaje-resultado");
  if (mensajeDiv) {
    mensajeDiv.textContent = "¡Batalla!";
    mensajeDiv.classList.remove("ganador", "perdedor", "empate");
  }
}

 /** 
 * @brief Calcula el resultado de una ronda entre el usuario y la CPU. 
 * 
 * Esta función compara la elección del usuario con la elección de la CPU 
 * y determina si la ronda termina en victoria, derrota o empate según 
 * las reglas del juego. 
 * 
 * @param {string} usuario - La elección del usuario (por ejemplo: "piedra", "papel", "tijera"...). 
 * @param {string} cpu - La elección de la CPU (por ejemplo: "piedra", "papel", "tijera"...). 
 * @return {string} El resultado de la ronda: "victoria", "derrota" o "empate". 
 */ 
function calcularResultadoJugada(usuario, cpu) {
  if (usuario === cpu) return "empate";

  const reglas = {
    piedra: ["tijera", "lagarto"],
    papel: ["piedra", "spock"],
    tijera: ["papel", "lagarto"],
    lagarto: ["papel", "spock"],
    spock: ["piedra", "tijera"],
  };

  if (reglas[usuario].includes(cpu)) {
    return "victoria";
  } else {
    return "derrota";
  }
}

/**
 * @brief Muestra el resultado final (mensaje de triunfo/derrota), añade las clases visuales correspondientes y llama actualizar contadores.
 * @param {string} resultado 'victoria', 'derrota', o 'empate'
 * @param {string} usuario La jugada elegida por usuario
 * @param {string} cpu La jugada elegida por cpu
 */
function mostrarResultadoJugada(resultado, usuario, cpu) {
  const mensajeDiv = document.getElementById("mensaje-resultado");
  if (!mensajeDiv) return;

  mensajeDiv.classList.remove("ganador", "perdedor", "empate");

  if (resultado === "victoria") {
    victorias++;
    mensajeDiv.textContent = "¡HAS GANADO!";
    mensajeDiv.classList.add("ganador");
  } else if (resultado === "derrota") {
    derrotas++;
    mensajeDiv.textContent = "¡HAS PERDIDO!";
    mensajeDiv.classList.add("perdedor");
  } else {
    empates++;
    mensajeDiv.textContent = "¡EMPATE!";
    mensajeDiv.classList.add("empate");
  }

  actualizarContadores();
}

/** 
 * @brief Actualiza los contadores de victorias, derrotas y empates en la interfaz. 
 * 
 * Esta función refleja los valores actuales de las variables globales 
 * `victorias`, `derrotas` y `empates` en los elementos del DOM correspondientes. 
 * 
 * @return {void} No devuelve ningún valor. 
 */ 
function actualizarContadores() {
  document.getElementById("contador-victorias").textContent = victorias;
  document.getElementById("contador-derrotas").textContent = derrotas;
  document.getElementById("contador-empates").textContent = empates;
}

/** 
 * @brief Inicializa los tooltips de los botones de elección. 
 * 
 * Esta función recorre todos los botones de elección, obtiene la jugada 
 * asociada a cada uno y configura el atributo `title` para mostrar 
 * un tooltip indicando qué opciones vence esa jugada. 
 * 
 * @return {void} No devuelve ningún valor. 
 */ 
function inicializarTooltips() {
  const mensajesTooltip = {
    piedra: "Piedra vence a: Tijera y Lagarto",
    papel: "Papel vence a: Piedra y Spock",
    tijera: "Tijera vence a: Papel y Lagarto",
    lagarto: "Lagarto vence a: Papel y Spock",
    spock: "Spock vence a: Piedra y Tijera",
  };

  const botones = document.querySelectorAll(".boton-eleccion-jugada");
  botones.forEach((boton) => {
    const jugada = boton.getAttribute("data-jugada");
    if (mensajesTooltip[jugada]) {
      boton.setAttribute("title", mensajesTooltip[jugada]);
    }
  });
}

/** 
 * @brief Muestra el modal con las reglas del juego. 
 * 
 * Esta función activa la clase necesaria para que el elemento de 
 * las reglas sea visible en la interfaz. 
 * 
 * @return {void} No devuelve ningún valor. 
 */ 
function mostrarReglas() {
  const modal = document.getElementById("reglas");
  if (modal) {
    modal.classList.add("reglas-visible");
  }
}

/** 
 * @brief Reinicia el juego a su estado inicial. 
 * 
 * Esta función realiza las siguientes acciones: 
 * - Restablece los contadores de victorias, derrotas y empates a cero. 
 * - Reinicia los displays del juego. 
 * - Actualiza los contadores en la interfaz. 
 * - Muestra un mensaje temporal indicando que el juego ha sido reiniciado. 
 * 
 * @return {void} No devuelve ningún valor. 
 */ 
function resetearJuego() {
  victorias = 0;
  derrotas = 0;
  empates = 0;
  actualizarContadores();
  reiniciarDisplays();

  const mensajeDiv = document.getElementById("mensaje-resultado");
  if (mensajeDiv) {
    mensajeDiv.textContent = "Juego Reiniciado";
    setTimeout(() => {
      mensajeDiv.textContent = "Estadísticas del Juego";
    }, 1500);
  }
}

function ocultarReglas() {
  const modal = document.getElementById("reglas");
  if (modal) {
    modal.classList.remove("reglas-visible");
  }
}

document.addEventListener("DOMContentLoaded", inicializarJuego);
