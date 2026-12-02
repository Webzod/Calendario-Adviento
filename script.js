const messages = [
  `Mi Chiquita, empieza diciembre y ya siento ilusión por todo lo bonito que podemos compartir. No necesito una fecha especial para agradecer que estés en mi vida: cualquier día se vuelve mejor cuando puedo pensarte, escucharte y quererte. Ojalá este calendario te recuerde, sorpresa a sorpresa, cuánto significas para mí.`,
  "Ojalá hoy te acuerdes de lo increíble que eres. Yo no dejo de pensarlo.",
  `Tu sonrisa tiene esa magia de volver más ligero cualquier día. Me encanta cuando aparece y saber que, aunque sea por un ratito, algo te hizo feliz. Ojalá hoy encuentres muchos motivos para sonreír; y si te falta alguno, aquí tienes uno: hay alguien que te quiere muchísimo y piensa en ti.`,
  "Vale por un abrazo largo, de esos que hacen que todo lo demás espere.",
  `Gracias por hacer especiales hasta los días más sencillos. A tu lado, una conversación cualquiera, una risa inesperada o simplemente compartir el mismo momento se convierten en recuerdos que guardo con cariño. Me gusta construir contigo esa felicidad tranquila que no necesita grandes planes para sentirse enorme.`,
  "Si pudiera envolver una cosa para ti, sería todo el amor que siento.",
  `Por si hoy se te olvida, quiero recordarte lo preciosa que eres por dentro y por fuera. Me encanta tu forma de ser, tus detalles y esa luz tan tuya que hace más bonito todo lo que te rodea. No tienes que demostrar nada para merecer amor: ya eres maravillosa tal como eres.`,
  "Hoy te debo tu postre favorito. Elige el día y lo hacemos realidad.",
  `Hay algo en estar contigo que calma el ruido del día. No siempre hace falta hablar ni hacer algo extraordinario; a veces basta con saber que estás cerca para que todo se sienta un poquito mejor. Gracias por ser ese lugar donde mi corazón puede descansar y sentirse en casa.`,
  "Un día más queriéndote, y todavía me parece increíble tener tanta suerte.",
  `Tu voz tiene una forma especial de acompañarme, incluso cuando el día va regular. Me gusta escucharte, saber cómo estás y compartir contigo esas conversaciones que hacen que el tiempo pase volando. Gracias por dejarme estar cerca de tu mundo; eres una de mis personas favoritas, hoy y siempre.`,
  "Vale por una cita juntos: tú escoges el plan, yo llevo las ganas.",
  `Contigo puedo reír, imaginar cosas bonitas y sentirme en casa siendo yo mismo. Aprecio muchísimo la confianza y el cariño que compartimos, y cada momento a tu lado me recuerda lo afortunado que soy. Gracias por ser tú, por dejarme conocerte y por hacer espacio para tantas cosas bonitas entre nosotros.`,
  "No hace falta que sea Navidad para decirte que eres mi deseo favorito.",
  `Mi beso de hoy va envuelto en todo el cariño que te tengo y se queda guardado hasta que pueda dártelo en persona. Ojalá, cuando llegue ese momento, te recuerde cuánto te extraño y lo mucho que disfruto estar cerquita de ti.`,
  "Cada recuerdo contigo se convierte en uno de mis favoritos.",
  `A veces la vida se vuelve más bonita por cosas que parecen pequeñas: una sonrisa tuya, un mensaje, una mirada o saber que compartimos otro día. Tú eres una de esas alegrías que agradezco de verdad. Ojalá nunca dudes del lugar tan especial que tienes en mi corazón.`,
  `Mi Disney, hoy cumplimos dieciocho meses juntos y no puedo creer lo rápido y lo bonito que ha pasado el tiempo a tu lado. 💗🥹✨

Año y medio, mi amor. Año y medio de risas, de abrazos, de conversaciones que no querían terminar y de días comunes que contigo se volvieron especiales. Si pudiera volver al principio, te elegiría una y mil veces otra vez.

Gracias por tu paciencia conmigo, por tu forma de cuidarme sin que te lo pida, por quedarte en los días difíciles y celebrar conmigo los buenos como si fueran tuyos. Gracias por ser mi calma cuando todo se siente ruidoso y por hacerme sentir siempre en casa.

Contigo aprendí que el amor bonito no es perfecto, es constante: se construye con detalles, con ganas y con la decisión de seguir eligiéndonos todos los días. Y eso es justo lo que quiero seguir haciendo contigo, mes a mes, sueño a sueño.

Prometo seguir cuidándote, respetándote y recordándote lo especial que eres, hoy y siempre.

Gracias por ser mi persona favorita, mi lugar seguro, mi cuento sin final. Te amo con todo mi corazón. 🥰❤️🥹✨💗

Feliz 18 mesecitos, mi Disney. Que vengan muchísimos más. 🥹❤️`,
  "Vale por una tarde sin apuros, solo tú y yo.",
  `Qué suerte la mía poder llamarte Mi Chiquita y compartir contigo tantos pedacitos de mi vida. Me gusta descubrirte día a día, aprender qué te hace feliz y seguir creando recuerdos a nuestro ritmo. Gracias por elegirme también; yo te volvería a elegir con todo mi corazón.`,
  "Tu felicidad también es una de mis cosas favoritas.",
  `Gracias por dejarme quererte a tu manera y por recibirme tal como soy. Valoro la confianza, la paciencia y todos esos detalles que hacen que lo nuestro se sienta tan nuestro. No somos perfectos, pero me encanta que podamos seguir aprendiendo, cuidándonos y escogiendo estar juntos.`,
  `Ya casi llega Navidad y, entre tantas luces y regalos, sigo pensando que uno de mis regalos más bonitos es tenerte en mi vida. Deseo que estos días te traigan calma, ilusión y momentos que te hagan sentir muy querida. Yo, por mi parte, voy a seguir agradeciendo cada día contigo.`,
  `Feliz Nochebuena, Mi Chiquita. Ojalá esta noche esté llena de cariño, tranquilidad y personas que te hagan bien. Quiero que recuerdes que te quiero muchísimo, no solo hoy: también en los días comunes, en los difíciles y en todos los que todavía nos quedan por compartir.`,
  `Feliz Navidad, amor. Mi deseo para ti es que hoy recibas tanto cariño como el que tú das, y que encuentres motivos para reír, descansar y sentirte acompañada. Gracias por ser parte de mis días y por hacer que esta época tenga todavía más significado para mí.`,
  `Después de tanta celebración, mi plan favorito sigue siendo compartir tiempo contigo. No importa si hacemos algo especial o si simplemente descansamos juntos: cuando estás a mi lado, cualquier plan tiene algo que lo hace único. Ojalá nos esperen muchos ratitos así, tranquilos y nuestros.`,
  "Gracias por cada sonrisa que compartimos este año. Ya espero las que vienen.",
  `No importa cómo termine el año: tenerte en mi vida ya lo hace especial. Me quedo con lo que aprendimos, con las risas y con cada momento que compartimos. Gracias por caminar conmigo hasta aquí; deseo que el año que viene nos regale nuevas razones para cuidarnos y celebrar nuestro amor.`,
  `Mi deseo para ti hoy es que nunca te falten razones para sonreír, personas que te quieran bien y momentos en los que puedas sentirte orgullosa de ti. Y cuando tengas un día complicado, recuerda que no tienes que poder con todo sola: aquí tienes a alguien que quiere acompañarte.`,
  `Cada día contigo suma un recuerdo que guardo con mucho cariño. Algunos son grandes aventuras y otros son instantes sencillos, pero todos tienen algo en común: me alegra haberlos vivido contigo. Gracias por formar parte de mi historia y por dejarme ser parte de la tuya.`,
  `Feliz último día del año, Mi Chiquita. Brindo por todo lo que vivimos, por lo que superamos y por las pequeñas alegrías que compartimos. Gracias por acompañarme en este año; deseo que el que viene nos encuentre queriéndonos, riéndonos y creando muchos recuerdos más.`
];

const coupons = new Map([
  [2, { title: "Un beso extra", message: "Este vale te da derecho a un beso extra, de esos que te debo con ganas y que siempre quisiera alargar un poquito más. Canjéalo cuando quieras." }],
  [4, { title: "Un abrazo largo", message: "Este abrazo es tuyo cuando necesites cariño, calma o simplemente tenerme cerquita. No tiene fecha de vencimiento: solo tienes que pedírmelo." }],
  [8, { title: "Tu postre favorito", message: "Tú eliges tu postre favorito y el día; yo quiero compartirlo contigo y convertir un antojo sencillo en un recuerdo dulce." }],
  [12, { title: "Una cita juntos", message: "Tú decides el plan y elegimos el momento juntos. Mi parte es estar contigo, ponerle ganas y hacer que esa cita sea especial." }],
  [19, { title: "Una tarde para nosotros", message: "Una tarde sin apuros ni distracciones, para compartir lo que más nos guste. El tiempo contigo siempre vale muchísimo para mí." }],
  [6, { title: "Un paseo juntos", message: "Vale por una caminata a donde tú quieras; quiero tomarte de la mano, escucharte y disfrutar el camino sin mirar el reloj." }],
  [10, { title: "Una escapada juntos", message: "Vale por una escapadita que planearemos juntos: elegimos la fecha y el destino y hacemos de esos días un recuerdo especial." }],
  [16, { title: "Un picnic para dos", message: "Tú escoges el lugar y yo preparo algo rico; lo demás es sentarnos juntitos, conversar y disfrutar de un momento solo para nosotros." }],
  [27, { title: "Noche de películas", message: "Tú eliges la película y los snacks; yo pongo los abrazos. Un plan perfecto para acurrucarnos y disfrutar de estar juntitos." }],
  [24, {
    title: "Tu regalo de Navidad",
    message: "Feliz Nochebuena, Mi Chiquita. Ojalá esta noche esté llena de cariño, tranquilidad y personas que te hagan bien. Quiero que recuerdes que te quiero muchísimo, no solo hoy, sino también en los días comunes, en los difíciles y en todos los que todavía nos quedan por compartir. Además, tengo una sorpresa que sé que te va a encantar muchísimo. Te la entregaré en persona, mi bebé hermosa. 💗🎁",
    validity: "Te la entrego en persona"
  }]
]);

const backdrop = document.querySelector("#surprise");
const dayLabel = document.querySelector("#letter-day");
const message = document.querySelector("#letter-message");
const closeButton = document.querySelector(".close");
const coupon = document.querySelector("#coupon");
const couponTitle = document.querySelector("#coupon-title");
const couponValidity = document.querySelector(".coupon-validity");
const day14Collage = document.querySelector("#day-14-collage");
const day21Collage = document.querySelector("#day-21-collage");
const day29Collage = document.querySelector("#day-29-collage");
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
    || ([14, 18, 21, 29].includes(day) && previewDay === String(day));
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
    const showDay29Collage = isAvailable && day === 29;
    const showVideo = isAvailable && day === 18;

    dayLabel.textContent = `Puerta ${day} · Diciembre${previewDay === String(day) && [14, 18, 21, 29].includes(day) ? " · Vista previa" : ""}`;
    coupon.hidden = !dayCoupon;
    day14Collage.hidden = !showCollage;
    day21Collage.hidden = !showBirthdayCollage;
    day29Collage.hidden = !showDay29Collage;
    anniversaryVideo.hidden = !showVideo;
    letter.classList.toggle("has-collage", showCollage || showBirthdayCollage || showDay29Collage);
    letter.classList.toggle("has-video", showVideo);
    if (dayCoupon) {
      couponTitle.textContent = dayCoupon.title;
      couponValidity.textContent = dayCoupon.validity ?? "Canjeable cuando quieras";
    }
    message.textContent = !isAvailable
      ? `Esta puerta se abre el ${day} de diciembre. Guarda la sorpresa para ese día, Mi Chiquita.`
      : showCollage
        ? `Ese día en la playa se quedó guardado entre mis recuerdos más bonitos. Me acuerdo de lo especial que fue compartir el mar, las fotos y ese tiempo juntos. No importa cuántas veces mire estas imágenes: siempre me van a recordar lo feliz que me hace vivir momentos así contigo.`
        : showBirthdayCollage
          ? `Qué bonito fue compartir contigo ese cumpleaños y guardar estos momentos en fotos. Más allá de la celebración, lo que más me gusta recordar es tenerte cerca y poder reír y disfrutar juntos. Gracias por sumar recuerdos tan lindos a nuestra historia; espero que nos queden muchísimas celebraciones por compartir. 💗`
          : showDay29Collage
            ? `Cada una de estas imágenes guarda un momento distinto, y todas me recuerdan cuánto disfruto compartir mi vida contigo. Algunos recuerdos son espontáneos y otros simplemente nos muestran tal como somos; por eso los quiero tanto. Mi deseo para ti es que nunca te falten motivos para sonreír, y ojalá yo pueda seguir regalándote muchos momentos bonitos. 💗`
        : dayCoupon?.message ?? messages[day - 1];
    letter.classList.toggle("has-long-message", Boolean(dayCoupon) || message.textContent.length > 200);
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

if (["14", "18", "21", "29"].includes(previewDay)) {
  introScreen.hidden = true;
  calendarPage.inert = false;
  calendarPage.removeAttribute("aria-hidden");
  calendar.classList.add("is-revealed");
  calendar.querySelector(`.door[data-day="${previewDay}"]`).click();
}
