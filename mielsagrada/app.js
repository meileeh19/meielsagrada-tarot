const IG_HANDLE = "@meielsagrada";
const IG_URL = "https://www.instagram.com/meielsagrada/";
const TARGET_YEAR = 2027;

const ARCANOS_MAYORES = {
  1: {
    numeral: "I",
    name: "EL MAGO",
    symbol: "🪄",
    meaning: "En 2027 se activa tu capacidad de iniciar, proponer y tomar las riendas de lo que quieres construir. Es un año de recursos disponibles, chispa mental y oportunidades para arrancar algo propio.",
    advice: "Elige una prioridad real y haz el primer movimiento; no necesitas tenerlo todo resuelto para empezar."
  },
  2: {
    numeral: "II",
    name: "LA SACERDOTISA",
    symbol: "🌙",
    meaning: "2027 te invita a leer entre líneas, observar antes de responder y confiar en tu intuición. Muchos movimientos importantes de este año ocurren por dentro o en silencio antes de hacerse visibles.",
    advice: "Guarda tus planes en reserva mientras maduran y no te apures a dar explicaciones."
  },
  3: {
    numeral: "III",
    name: "LA EMPERATRIZ",
    symbol: "🌿",
    meaning: "Año fértil para crear, cuidar tu cuerpo y tu espacio, y dar crecimiento a proyectos o vínculos. Hay energía de expansión y disfrute cuando dejas de exigirte en modo automático.",
    advice: "Nutre lo que quieres ver crecer y permítete recibir apoyo sin culpa."
  },
  4: {
    numeral: "IV",
    name: "EL EMPERADOR",
    symbol: "🏛️",
    meaning: "2027 pide estructura, límites claros y decisiones con los pies en la tierra. Es un buen momento para ordenar pendientes, fijar metas medibles y sostener tu autoridad personal.",
    advice: "Pon orden en tus rutinas y define límites sanos donde antes cedías de más."
  },
  5: {
    numeral: "V",
    name: "EL SUMO SACERDOTE",
    symbol: "📜",
    meaning: "Año marcado por el aprendizaje, la coherencia, los estudios o la búsqueda de guía y criterios sólidos. Te ayuda a tomar decisiones alineadas con lo que consideras valioso y serio.",
    advice: "Apóyate en bases firmes y rodéate de personas o espacios que aporten claridad real."
  },
  6: {
    numeral: "VI",
    name: "LOS ENAMORADOS",
    symbol: "💞",
    meaning: "En 2027 cobran peso las elecciones del corazón, las alianzas y lo que eliges sostener en tus vínculos. Es un año de definiciones donde elegir una cosa implica dejar ir otra.",
    advice: "Decide desde lo que sí quieres y no desde el miedo a decepcionar a otros."
  },
  7: {
    numeral: "VII",
    name: "EL CARRO",
    symbol: "🧭",
    meaning: "Energía de avance, enfoque y empuje para sacar adelante metas que traías pendientes. 2027 favorece moverte con dirección cuando logras alinear tus emociones con tu objetivo.",
    advice: "Mantén la vista en el destino y no disperses tu energía en batallas menores."
  },
  8: {
    numeral: "VIII",
    name: "LA JUSTICIA",
    symbol: "⚖️",
    meaning: "Año de equilibrio, claridad mental, acuerdos y cosecha coherente con tus decisiones pasadas. 2027 te pide mirar las cosas con objetividad y asumir lo que te corresponde sin dramatizar.",
    advice: "Pon en orden papeles, tratos o conversaciones pendientes y actúa con honestidad."
  },
  9: {
    numeral: "IX",
    name: "EL ERMITAÑO",
    symbol: "🕯️",
    meaning: "2027 trae pausas necesarias, depuración y búsqueda de respuestas desde tu propio criterio. Menos ruido externo te permite notar qué sigue teniendo sentido para ti y qué ya no.",
    advice: "Regálate tiempos a solas para pensar con calma antes de comprometerte."
  },
  10: {
    numeral: "X",
    name: "LA RUEDA DE LA FORTUNA",
    symbol: "🎡",
    meaning: "Año de cambios de ritmo, giros inesperados y nuevas etapas que se abren. En 2027 la constancia rígida funciona menos que la capacidad de adaptarte cuando cambia el escenario.",
    advice: "Mantente flexible ante los cambios y aprovecha las ventanas que se abran."
  },
  11: {
    numeral: "XI",
    name: "LA FUERZA",
    symbol: "🦁",
    meaning: "Tu mayor fortaleza en 2027 será la templanza, la paciencia y el manejo sereno de tus emociones. Es un año para sostener procesos complejos con firmeza tranquila, sin golpes de timón.",
    advice: "Responde con calma y constancia; la firmeza serena pesa más que el impulso."
  },
  12: {
    numeral: "XII",
    name: "EL COLGADO",
    symbol: "🔮",
    meaning: "2027 puede traer pausas, esperas o situaciones que te obligan a cambiar el ángulo desde el que miras un tema. Lo que parece detenido a veces está acomodando una perspectiva nueva.",
    advice: "No fuerces lo que está en pausa; observa el problema desde otro punto de vista."
  },
  13: {
    numeral: "XIII",
    name: "LA MUERTE",
    symbol: "🦋",
    meaning: "Año de cierre de ciclos, limpieza profunda y transformación real. En 2027 se suelta una etapa, dinámica o costumbre que ya cumplió su función para dar paso a otra distinta.",
    advice: "Cierra lo que ya terminó con claridad y no intentes sostener lo que ya no crece."
  },
  14: {
    numeral: "XIV",
    name: "LA TEMPLANZA",
    symbol: "🏺",
    meaning: "2027 favorece la armonía, la sanación gradual y el ajuste fino entre distintas áreas de tu vida. Es un año para avanzar sin extremos, encontrando un ritmo que puedas sostener.",
    advice: "Busca el equilibrio diario y avanza paso a paso sin quemarte en el intento."
  },
  15: {
    numeral: "XV",
    name: "EL DIABLO",
    symbol: "🔥",
    meaning: "Año para hacer consciente dónde hay apegos, presiones, deseos intensos o hábitos que te restan libertad. En 2027 ver con claridad qué te ata es el primer paso para recuperar tu margen de elección.",
    advice: "Revisa qué haces por costumbre o presión y recupera el control de tu tiempo y energía."
  },
  16: {
    numeral: "XVI",
    name: "LA TORRE",
    symbol: "⚡",
    meaning: "2027 puede traer verdades que caen de golpe o cambios bruscos en planes o estructuras frágiles. Aunque al inicio incomode, libera espacio para construir algo más real y estable.",
    advice: "No te aferres a estructuras que ya estaban tambaleando; enfócate en reconstruir con calma."
  },
  17: {
    numeral: "XVII",
    name: "LA ESTRELLA",
    symbol: "✨",
    meaning: "Año de respiro, claridad, inspiración y reconexión con lo que te ilusiona. Tras procesos intensos, 2027 ayuda a recuperar confianza, serenidad y visión a mediano plazo.",
    advice: "Cuida tu esperanza con pasos reales y mantén cerca lo que te devuelve la paz."
  },
  18: {
    numeral: "XVIII",
    name: "LA LUNA",
    symbol: "🌕",
    meaning: "2027 activa la sensibilidad, los sueños, las dudas y las zonas grises donde aún no se ve todo completo. Es un año para transitar emociones profundas sin dejarte llevar por escenarios imaginarios.",
    advice: "Escucha tu intuición, pero confirma los hechos antes de tomar decisiones grandes."
  },
  19: {
    numeral: "XIX",
    name: "EL SOL",
    symbol: "☀️",
    meaning: "Año de visibilidad, claridad, vitalidad y avances concretos en lo que has trabajado. En 2027 se disipan muchas dudas y hay mayor apertura para disfrutar logros y vínculos sanos.",
    advice: "Muéstrate sin rodeos y aprovecha los momentos de claridad para avanzar."
  },
  20: {
    numeral: "XX",
    name: "EL JUICIO",
    symbol: "🎺",
    meaning: "2027 marca un llamado a despertar, hacer balance de una etapa y responder a una decisión clave. Es momento de dejar atrás culpas o dudas viejas y asumir un nuevo paso.",
    advice: "Haz tu balance con honestidad y atrévete a dar el paso que ya sabes que toca."
  },
  21: {
    numeral: "XXI",
    name: "EL MUNDO",
    symbol: "🌍",
    meaning: "Año de cierre exitoso de un ciclo importante, integración y expansión de horizontes. En 2027 puedes sentir que una etapa completa su recorrido y se abre un panorama más amplio.",
    advice: "Cierra bien lo que ya culminó y abre tu mirada a nuevas oportunidades."
  },
  22: {
    numeral: "0 / XXII",
    name: "EL LOCO",
    symbol: "🎒",
    meaning: "2027 trae aire fresco, ganas de probar algo distinto y apertura a empezar desde un lugar más libre. Es un año de movimiento y aprendizaje si sabes combinar espontaneidad con cuidado.",
    advice: "Atrévete a explorar lo nuevo con mente abierta, pero cuidando tus pasos básicos."
  }
};

function sumarDigitos(numero) {
  return String(numero)
    .split("")
    .reduce((acc, digito) => acc + Number(digito), 0);
}

function calcularArcano2027(dia, mes) {
  const diaStr = String(dia).padStart(2, "0");
  const mesStr = String(mes).padStart(2, "0");
  const anioStr = String(TARGET_YEAR);

  const secuencia = `${diaStr}${mesStr}${anioStr}`.split("");
  const formula = secuencia.join("+");
  let total = secuencia.reduce((acc, d) => acc + Number(d), 0);

  while (total > 22) {
    total = sumarDigitos(total);
  }

  const arcanoNum = total === 0 ? 22 : total;
  return {
    numero: arcanoNum,
    formula: `${formula} = ${arcanoNum}`
  };
}

let ultimoArcanoCalculado = null;

document.getElementById("arcanoForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const dia = Number(document.getElementById("birthDay").value);
  const mes = Number(document.getElementById("birthMonth").value);
  if (!dia || !mes) return;

  const { numero, formula } = calcularArcano2027(dia, mes);
  const arcano = ARCANOS_MAYORES[numero];
  ultimoArcanoCalculado = `${arcano.numeral}. ${arcano.name} (${formula})`;

  document.getElementById("resNumeral").textContent = arcano.numeral;
  document.getElementById("resSymbol").textContent = arcano.symbol;
  document.getElementById("resName").textContent = arcano.name;
  document.getElementById("resCalc").textContent = formula;
  document.getElementById("resTitle").textContent = `${arcano.numeral}. ${arcano.name}`;
  document.getElementById("resMeaning").textContent = arcano.meaning;
  document.getElementById("resAdvice").textContent = arcano.advice;

  document.getElementById("arcanoResult").classList.remove("hidden");
});

document.getElementById("bookAnnualFromArcano").addEventListener("click", () => {
  document.getElementById("selectedReading").value = "Lectura Anual 2027";
  document.getElementById("horarios").scrollIntoView({ behavior: "smooth" });
});

document.querySelectorAll(".select-reading").forEach((btn) => {
  btn.addEventListener("click", () => {
    const reading = btn.getAttribute("data-reading");
    document.getElementById("selectedReading").value = reading;
    document.getElementById("horarios").scrollIntoView({ behavior: "smooth" });
  });
});

function construirMensajeReserva() {
  const lectura = document.getElementById("selectedReading").value;
  const horario = document.getElementById("selectedSlot").value;
  const nombre = document.getElementById("clientName").value.trim() || "Consultante";

  let mensaje = `Hola ${IG_HANDLE}, soy ${nombre}. Quiero solicitar: ${lectura} en el horario matutino (${horario}).`;
  if (lectura === "Lectura Anual 2027" && ultimoArcanoCalculado) {
    mensaje += ` Mi Arcano 2027 calculado fue: ${ultimoArcanoCalculado}.`;
  }
  return mensaje;
}

function mostrarFeedback(texto) {
  const box = document.getElementById("bookingFeedback");
  box.textContent = texto;
  box.classList.remove("hidden");
}

document.getElementById("bookingForm").addEventListener("submit", async (e) => {
  e.preventDefault();
  const mensaje = construirMensajeReserva();
  try {
    await navigator.clipboard.writeText(mensaje);
    mostrarFeedback(`Mensaje copiado: "${mensaje}" — Pégalo en el DM de ${IG_HANDLE}.`);
  } catch (_) {
    mostrarFeedback(`Copia y pega este mensaje en el DM de ${IG_HANDLE}: "${mensaje}"`);
  }
  window.open(IG_URL, "_blank", "noopener,noreferrer");
});