// ===== EDITÁ SOLO ESTE ARCHIVO =====
// Fotos: copialas en la carpeta "fotos". Música: en "musica".
// Respetá las comillas y las comas.
const CONTENIDO = {
  para: "Mi amor",
  musica: "musica/cancion.mpeg",
  anioNuevo: "2027-01-01T00:00:00",

  // tipo: "mensaje" (texto), "completa" (foto a pantalla) o "pegadas" (1 a 3 fotos)
  cinematica: [
    { tipo: "mensaje", titulo: "Nuestro 2026", texto: "Antes de que termine el año, quiero mostrarte algo." },
    { tipo: "completa", foto: "fotos/1.jpeg", texto: "Acá empezó una parte hermosa del año." },
    { tipo: "pegadas", fotos: ["fotos/2.jpeg", "fotos/3.jpeg"], texto: "Los días simples con vos." },
    { tipo: "mensaje", titulo: "Gracias", texto: "Por las risas, la paciencia y los abrazos." },
    { tipo: "pegadas", fotos: ["fotos/4.jpeg", "fotos/5.jpeg", "fotos/6.jpeg"], texto: "Momentos que guardo para siempre." },
    { tipo: "completa", foto: "fotos/7.jpeg", texto: "Y lo mejor todavía está por venir." }
  ],
  segundosPorEscena: 6,

  saludo: "¡Feliz 2027!",
  mensajeNuevo: "Empezamos otro año, ahora juntos <3.",
  planes: ["Explorar sanvi", "pasar San Valentin", "probar sabores de helados nuevos", "Terminar el cuaderno", "ver al menos 5 series juntos", "durar toda la vida. digo digo"],
  ideas: ["Experimentar con reposteria", "Crear una cancion juntos", "aguantar un beso mas de 15 minutos"],

  // Un deseo por cada uva (mes)
  uvas: ["acostarnos un rato para ver helluva","Terminarte de enseñar a alrmar el cubo","un dia explorando sanvi","pasar el mejor cumpleaños de tu vida","ir de tus abuelos","Escada a donde sea","Una tarde haciendo manualidades","Ir a verte ganar en parlamenteo con el proyecto que quieras","celebrar nuestro ¿BESIVERSARIO? jeje (aniversario del beso jsjs)","disfrazarnos y salir a pedir caramelos","Celebrar nuestro aniversario ''Oficial'' jsjsjsjs","Otro año nuevo juntos <3"],

  frasco: ["Tu risa ilumina mis dias","Con vos hasta esperar es lindo.","Sos mi lugar tranquilo y seguro.","Me haces querer ser mejor.","Te admiro al ser vos."],
  cupones: ["Un dia siendo tu esclavo","amarte para toda la vida","Un poema hecho por mua","Una cita sorpresa"],

  carta: { abrir: "2025-12-31T00:00:00", texto: `
        mi amor, te escribo esto desde el 2026 mandando saludos a nuestros yo del 2028 practicamente jsjsjs.
        te voy a decir algo, ahora, 31 de diciembre del 2026, que te amo, que sos de lo mejor en mi vida, que da miedo amar, pero contigo siento que de verdad vale la pena.
        tambien quiero decirte que no tengo dudas que leeras esto el año que viene, porque se con certeza de que seguiremos juntos.
        y algo para mi yo del futuro, CUIDALO TARADO, no seas idiota, es lo mejor que te puede pasar, no importa como se identifique o sienta que es,
        amalo en todas las formas, siempre, porque se merece eso, porque vale mas que eso, metetelo en la cabeza o ire del pasado a recordartelo.
        y porfavor mi amor, si llego a olvidar lo especial que sos, hacemelo acordar,
        y si lo haces y sigo sin tratarte como te mereces, andate, sali de ahi, porque vos te mereces el mundo, no, el universo entero te mereces, y si quien sea te hace pensar o sentir lo contrario es un idiota. 

        te amo con todo el corazon, y espero pasemos un 2027 increible, divertido, con altibajos, pero siempre juntos <3
    `}
};
