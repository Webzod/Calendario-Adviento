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
  `Mi Disney, hoy cumplimos dieciocho meses juntos y no puedo creer lo rápido y lo bonito que ha pasado el tiempo a tu lado. 💗🥹✨

Año y medio, mi amor. Año y medio de risas, de abrazos, de conversaciones que no querían terminar y de días comunes que contigo se volvieron especiales. Si pudiera volver al principio, te elegiría una y mil veces otra vez.

Gracias por tu paciencia conmigo, por tu forma de cuidarme sin que te lo pida, por quedarte en los días difíciles y celebrar conmigo los buenos como si fueran tuyos. Gracias por ser mi calma cuando todo se siente ruidoso y por hacerme sentir siempre en casa.

Contigo aprendí que el amor bonito no es perfecto, es constante: se construye con detalles, con ganas y con la decisión de seguir eligiéndonos todos los días. Y eso es justo lo que quiero seguir haciendo contigo, mes a mes, sueño a sueño.

Prometo seguir cuidándote, respetándote y recordándote lo especial que eres, hoy y siempre.

Gracias por ser mi persona favorita, mi lugar seguro, mi cuento sin final. Te amo con todo mi corazón. 🥰❤️🥹✨💗

Feliz 18 mesecitos, mi Disney. Que vengan muchísimos más. 🥹❤️`,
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

const coupons = new Map([
  [2, { title: "Un beso extra", message: "Canjeable cuando quieras; te lo guardo con todo mi cariño." }],
  [4, { title: "Un abrazo largo", message: "Canjeable en persona, en cualquier momento que necesites uno." }],
  [8, { title: "Tu postre favorito", message: "Tú eliges el día y el postre; yo me encargo de cumplir este antojo." }],
  [12, { title: "Una cita juntos", message: "Tú eliges el plan; yo pongo las ganas y todo mi cariño." }],
  [19, { title: "Una tarde para nosotros", message: "Sin prisas ni distracciones: solo tú y yo." }]
]);

const backdrop = document.querySelector("#surprise");
const dayLabel = document.querySelector("#letter-day");
const message = document.querySelector("#letter-message");
const closeButton = document.querySelector(".close");
const coupon = document.querySelector("#coupon");
const couponTitle = document.querySelector("#coupon-title");
const day14Collage = document.querySelector("#day-14-collage");
const day21Collage = document.querySelector("#day-21-collage");
const anniversaryVideo = document.querySelector("#anniversary-video");
const letter = document.querySelector(".letter");
const introScreen = document.querySelector("#intro-screen");
const openCalendarButton = document.querySelector("#open-calendar");
const calendarPage = document.querySelector("#calendar-page");
const calendar = document.querySelector(".calendar");
const doors = Array.from(calendar.querySelectorAll(".door"));
const previewDay = new URLSearchParams(window.location.search).get("preview");

for (let index = doors.length - 1; index > 0; index--) {
  const randomIndex = Math.floor(Math.random() * (index + 1));
  [doors[index], doors[randomIndex]] = [doors[randomIndex], doors[index]];
}

doors.forEach((door, index) => {
  calendar.append(door);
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
  return today.getMonth() !== 11
    || day <= today.getDate()
    || ([14, 18, 21].includes(day) && previewDay === String(day));
}

function closeLetter() {
  anniversaryVideo.pause();
  anniversaryVideo.load();
  backdrop.hidden = true;
}

doors.forEach((door) => {
  door.addEventListener("click", () => {
    const day = Number(door.dataset.day);
    const isAvailable = canOpen(day);
    const dayCoupon = isAvailable ? coupons.get(day) : undefined;
    const showCollage = isAvailable && day === 14;
    const showBirthdayCollage = isAvailable && day === 21;
    const showVideo = isAvailable && day === 18;

    dayLabel.textContent = `Puerta ${day} · Diciembre${previewDay === String(day) && [14, 18, 21].includes(day) ? " · Vista previa" : ""}`;
    coupon.hidden = !dayCoupon;
    day14Collage.hidden = !showCollage;
    day21Collage.hidden = !showBirthdayCollage;
    anniversaryVideo.hidden = !showVideo;
    letter.classList.toggle("has-collage", showCollage || showBirthdayCollage);
    letter.classList.toggle("has-video", showVideo);
    if (dayCoupon) couponTitle.textContent = dayCoupon.title;
    message.textContent = !isAvailable
      ? `Esta puerta se abre el ${day} de diciembre. Guarda la sorpresa para ese día, Mi Chiquita.`
      : showCollage
        ? "Ese día en la playa se queda entre mis recuerdos favoritos. Gracias por cada momento a tu lado."
        : showBirthdayCollage
          ? "Qué bonito fue celebrar ese día contigo. Gracias por hacer que cada momento a tu lado se convierta en un recuerdo tan especial. 💗"
        : dayCoupon?.message ?? messages[day - 1];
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

if (["14", "18", "21"].includes(previewDay)) {
  introScreen.hidden = true;
  calendarPage.inert = false;
  calendarPage.removeAttribute("aria-hidden");
  calendar.classList.add("is-revealed");
  calendar.querySelector(`.door[data-day="${previewDay}"]`).click();
}
