const messages = [
  "Empieza diciembre y ya tengo mi regalo favorito: poder compartirlo contigo.",
  "Ojalá hoy te acuerdes de lo increíble que eres. Yo no dejo de pensarlo.",
  "Tu sonrisa es mi lugar favorito. Que hoy tengas mil motivos para compartirla.",
  "Vale por un abrazo largo, de esos que hacen que todo lo demás espere.",
  "Gracias por hacer especiales hasta los días más sencillos.",
  "Si pudiera envolver una cosa para ti, sería todo el amor que siento.",
  "Recordatorio del día: eres preciosa por dentro y por fuera.",
  "Hoy te debo tu postre favorito. Elige el día y lo hacemos realidad.",
  "Me encanta la paz que siento cuando estoy contigo.",
  "Un día más queriéndote, y todavía me parece increíble tener tanta suerte.",
  "Tu voz puede mejorar cualquier día. Gracias por ser mi persona favorita.",
  "Vale por una cita juntos: tú escoges el plan, yo llevo las ganas.",
  "Me haces reír, soñar y sentirme en casa. Gracias por tanto.",
  "No hace falta que sea Navidad para decirte que eres mi deseo favorito.",
  "Hoy te mando un beso extra, guardado aquí hasta que pueda dártelo.",
  "Cada recuerdo contigo se convierte en uno de mis favoritos.",
  "Eres ese pequeño milagro que hace que todo se sienta más bonito.",
  "Prometo seguir eligiéndote en los días fáciles y también en los difíciles.",
  "Vale por una tarde sin apuros, solo tú y yo.",
  "Qué suerte la mía de poder llamarte Mi Chiquita.",
  "Tu felicidad también es una de mis cosas favoritas.",
  "Gracias por dejarme quererte a tu manera y por quererme como soy.",
  "Ya casi llega Navidad, pero mi mejor regalo sigue siendo tenerte.",
  "Feliz Nochebuena, Mi Chiquita. Te quiero hoy, mañana y todos los días.",
  "Feliz Navidad, amor. Ojalá hoy esté lleno de abrazos, alegría y momentos bonitos.",
  "Después de tanta celebración, mi plan favorito sigue siendo pasar tiempo contigo.",
  "Gracias por cada sonrisa que compartimos este año. Ya espero las que vienen.",
  "No importa cómo termine el año: tenerte en mi vida ya lo hace especial.",
  "Un deseo para hoy: que nunca te falten motivos para sonreír.",
  "Cada día contigo suma un recuerdo que guardo con mucho cariño.",
  "Feliz último día del año, Mi Chiquita. Brindo por todo lo vivido y por muchos días más a tu lado."
];

const backdrop = document.querySelector("#surprise");
const dayLabel = document.querySelector("#letter-day");
const message = document.querySelector("#letter-message");
const closeButton = document.querySelector(".close");
const introScreen = document.querySelector("#intro-screen");
const openCalendarButton = document.querySelector("#open-calendar");
const calendarPage = document.querySelector("#calendar-page");
const calendar = document.querySelector(".calendar");
const doors = document.querySelectorAll(".door");

doors.forEach((door, index) => {
  door.style.setProperty("--reveal-delay", `${index * 45}ms`);
});

openCalendarButton.addEventListener("click", () => {
  openCalendarButton.disabled = true;
  introScreen.classList.add("is-opening");

  window.setTimeout(() => {
    introScreen.hidden = true;
    calendarPage.inert = false;
    calendarPage.removeAttribute("aria-hidden");
    calendar.classList.add("is-revealed");
    doors[0].focus();
  }, window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 1250);
});

function canOpen(day) {
  const today = new Date();
  return today.getMonth() !== 11 || day <= today.getDate();
}

function closeLetter() {
  backdrop.hidden = true;
}

doors.forEach((door) => {
  door.addEventListener("click", () => {
    const day = Number(door.dataset.day);
    dayLabel.textContent = `Puerta ${day} · Diciembre`;
    message.textContent = canOpen(day)
      ? messages[day - 1]
      : `Esta puerta se abre el ${day} de diciembre. Guarda la sorpresa para ese día, Mi Chiquita.`;
    backdrop.hidden = false;
    closeButton.focus();
  });
});

closeButton.addEventListener("click", closeLetter);
backdrop.addEventListener("click", (event) => {
  if (event.target === backdrop) closeLetter();
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !backdrop.hidden) closeLetter();
});
