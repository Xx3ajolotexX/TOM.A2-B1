/* ==========================================================================
   GRAMÁTICA · DICIEMBRE 2026
   Temas: presente (desde el 1), pasado (desde el 8), preposiciones de lugar
   (desde el 15). Cada tema incluye los micro-temas que evalúa la Parte 4 del
   simulacro: reflexivos y love + -ing (presente); voz pasiva "was born" y
   preposiciones de tiempo (pasado).
   Las palabras funcionales de cada tema se enseñan DENTRO de la lección (con
   tarjeta) y entran al repaso espaciado como el resto del vocabulario.
   Estado: pendiente de revisión.
   ========================================================================== */

// ---------- Palabras que se enseñan dentro de las lecciones ----------
TOMDATA.addVocab({ pack: 'gram-2026-12', titulo: 'Palabras de gramática (diciembre)', desde: '2026-12-01', viaGramatica: true, estado: 'pendiente de revisión' }, [
  // presente: pronombres reflexivos
  { gram: 'presente', en: 'myself', es: 'yo mismo; a mí mismo', pos: 'pronombre', emoji: '🙋', cat: 'reflexivos',
    ex: 'I prepare myself for every exam.', exEs: 'Yo me preparo para cada examen.', hint: { t: 'familia', x: 'my + self: la acción vuelve a mí.' } },
  { gram: 'presente', en: 'yourself', es: 'tú mismo; a ti mismo', pos: 'pronombre', emoji: '🫵', cat: 'reflexivos',
    ex: 'Check yourself before the interview.', exEs: 'Revísate antes de la entrevista.', hint: { t: 'familia', x: 'your + self.' } },
  { gram: 'presente', en: 'himself', es: 'él mismo; a sí mismo', pos: 'pronombre', emoji: '👨', cat: 'reflexivos',
    ex: 'Albert taught himself maths.', exEs: 'Albert aprendió matemáticas por sí mismo.', hint: { t: 'familia', x: 'him + self: para un hombre.' } },
  { gram: 'presente', en: 'herself', es: 'ella misma; a sí misma', pos: 'pronombre', emoji: '👩', cat: 'reflexivos',
    ex: 'Lina made a promise to herself.', exEs: 'Lina se hizo una promesa a sí misma.', hint: { t: 'familia', x: 'her + self: para una mujer.' } },
  { gram: 'presente', en: 'ourselves', es: 'nosotros mismos', pos: 'pronombre', emoji: '👫', cat: 'reflexivos',
    ex: 'We cook for ourselves on Sundays.', exEs: 'Cocinamos para nosotros mismos los domingos.', hint: { t: 'familia', x: 'our + selves (plural: -selves).' } },
  { gram: 'presente', en: 'themselves', es: 'ellos mismos', pos: 'pronombre', emoji: '👥', cat: 'reflexivos',
    ex: 'The students organize themselves in groups.', exEs: 'Los estudiantes se organizan en grupos.', hint: { t: 'familia', x: 'them + selves.' } },
  // pasado: tiempo
  { gram: 'pasado', en: 'born', es: 'nacido (was born = nació)', pos: 'verbo', emoji: '👶', cat: 'tiempo',
    ex: 'Einstein was born in 1879.', exEs: 'Einstein nació en 1879.', hint: { t: 'patrón', x: 'En inglés “nacer” va en pasiva: I was born, they were born.' } },
  { gram: 'pasado', en: 'ago', es: 'hace (tiempo)', pos: 'adverbio', emoji: '⏪', cat: 'tiempo',
    ex: 'She got the job two years ago.', exEs: 'Ella consiguió el trabajo hace dos años.', hint: { t: 'patrón', x: 'Va DESPUÉS del tiempo: two years ago = hace dos años.' } },
  { gram: 'pasado', en: 'until', es: 'hasta (que)', pos: 'conector', emoji: '⏳', cat: 'tiempo',
    ex: 'He didn’t speak until he was eight years old.', exEs: 'Él no habló hasta que tuvo ocho años.', hint: { t: 'imagen', x: 'until marca el final: hasta ese momento.' } },
  { gram: 'pasado', en: 'during', es: 'durante', pos: 'preposición', emoji: '⏱️', cat: 'tiempo',
    ex: 'We talk with friends during the break.', exEs: 'Hablamos con amigos durante el recreo.', hint: { t: 'cognado', x: 'during ≈ durante (dur-).' } },
  // preposiciones de lugar
  { gram: 'preposiciones', en: 'next to', es: 'al lado de', pos: 'preposición', emoji: '↔️', cat: 'prep-lugar',
    ex: 'The office is next to the entrance.', exEs: 'La oficina está al lado de la entrada.', hint: { t: 'literal', x: 'next (siguiente) + to: justo al lado.' } },
  { gram: 'preposiciones', en: 'between', es: 'entre (dos cosas)', pos: 'preposición', emoji: '↕️', cat: 'prep-lugar',
    ex: 'My desk is between the door and the window.', exEs: 'Mi pupitre está entre la puerta y la ventana.', hint: { t: 'imagen', x: 'be-TWEEN: “two” escondido: entre dos.' } },
  { gram: 'preposiciones', en: 'opposite', es: 'frente a (al otro lado)', pos: 'preposición', emoji: '🔁', cat: 'prep-lugar',
    ex: 'There is a park opposite our school.', exEs: 'Hay un parque frente a nuestro colegio.', hint: { t: 'cognado', x: 'opposite ≈ opuesto: en el lado opuesto.' } },
  { gram: 'preposiciones', en: 'behind', es: 'detrás de', pos: 'preposición', emoji: '🔙', cat: 'prep-lugar',
    ex: 'The children are playing behind the house.', exEs: 'Los niños están jugando detrás de la casa.', hint: { t: 'imagen', x: 'behind = lo que queda a tu espalda, detrás.' } },
  { gram: 'preposiciones', en: 'in front of', es: 'delante de', pos: 'preposición', emoji: '⏩', cat: 'prep-lugar',
    ex: 'The teacher stands in front of the board.', exEs: 'La profesora se para delante del tablero.', hint: { t: 'literal', x: 'front = frente: in front of = al frente de.' } },
  { gram: 'preposiciones', en: 'above', es: 'encima de (sin tocar)', pos: 'preposición', emoji: '⬆️', cat: 'prep-lugar',
    ex: 'The classrooms are above the library.', exEs: 'Los salones están encima de la biblioteca.', hint: { t: 'imagen', x: 'above = arriba, en el aire; on = tocando la superficie.' } },
  { gram: 'preposiciones', en: 'nearby', es: 'cerca; cercano', pos: 'adverbio', emoji: '📍', cat: 'prep-lugar',
    ex: 'There is a supermarket nearby.', exEs: 'Hay un supermercado cerca.', hint: { t: 'familia', x: 'near (cerca) + by: por aquí cerca.' } },
  { gram: 'preposiciones', en: 'inside', es: 'adentro; dentro de', pos: 'preposición', emoji: '📥', cat: 'prep-lugar',
    ex: 'Please wait inside the school.', exEs: 'Por favor esperen dentro del colegio.', hint: { t: 'familia', x: 'in + side (lado): el lado de adentro.' } },
  { gram: 'preposiciones', en: 'outside', es: 'afuera; fuera de', pos: 'preposición', emoji: '📤', cat: 'prep-lugar',
    ex: 'We play outside when it is hot.', exEs: 'Jugamos afuera cuando hace calor.', hint: { t: 'familia', x: 'out + side: el lado de afuera.' } }
]);

// ---------- Tema 1: Presente ----------
TOMDATA.addGrammar({
  id: 'presente', titulo: 'Presente simple y continuo', desde: '2026-12-01', mes: '2026-12', alimenta: ['P3', 'P4', 'P6'], estado: 'pendiente de revisión',
  leccion: {
    prediccion: { q: '¿Cuál suena bien?', options: ['She work in an office.', 'She works in an office.'], answer: 1, explica: 'con he, she, it el verbo en presente lleva -s.' },
    regla: `<p><b>Presente simple</b> = hábitos y hechos: <i>I work, she works</i>. Con <b>he, she, it</b> el verbo lleva <b>-s</b> (o <b>-es</b> después de -s, -sh, -ch, -o: <i>teaches, goes</i>).</p>
      <p><b>Presente continuo</b> = algo que está pasando ahora: <b>am / is / are + verbo-ing</b>. <i>She is working now.</i> Palabras pista: <i>now, right now, look!</i></p>
      <p><b>have / has</b>: I, you, we, they <b>have</b>; he, she, it <b>has</b>.</p>
      <p><b>love, like, enjoy, finish + -ing</b>: <i>He loves playing football.</i></p>
      <p><b>Reflexivos</b> (-self / -selves): la acción vuelve al mismo sujeto. <i>He prepares himself.</i></p>`,
    ejemplos: [
      { en: 'Lina {works} in a call center.', es: 'Lina trabaja en un call center (hábito).' },
      { en: 'Right now she {is talking} to a customer.', es: 'Ahora mismo está hablando con un cliente (ahora).' },
      { en: 'Her son {has} a new teacher.', es: 'Su hijo tiene un profesor nuevo (he/she/it → has).' },
      { en: 'She {enjoys meeting} new people and {prepares herself} for every shift.', es: 'Disfruta conocer gente nueva y se prepara para cada turno.' }
    ],
    error: { no: 'He love play football.', si: 'He loves playing football.', porque: 'Dos errores muy comunes: falta la -s de he/she/it y falta el -ing después de love.' }
  },
  observacion: {
    titulo: 'A day at the office', genero: 'Relato en primera persona',
    texto: 'My name is Ana and I {work} in an office in Medellín. Every day I {start} at eight. My boss {has} a lot of meetings, so I {answer} the phone and {check} the timetable. Right now I {am preparing} a project for a big company. I {love working} here because my colleagues {help} me, and I always {prepare} {myself} for the day.',
    pregunta: { q: '¿Qué acción está pasando AHORA (presente continuo)?', options: ['I work in an office.', 'I am preparing a project.', 'I start at eight.'], answer: 1, explica: 'am preparing = am + verbo-ing, con la pista “Right now”.' }
  },
  practica: {
    titulo: 'Our English teacher',
    texto: 'Mrs. Rojas (1) English at our school. She (2) three classes every day. Right now she (3) a project about the river with her students. She (4) a big library at home, and she loves (5) books. She always prepares (6) for her lessons. Her students (7) her because she (8) very interesting stories.',
    items: [
      { options: ['teach', 'teaches', 'teaching'], answer: 1, tema: 'presente-s', explica: 'Sujeto she → teaches (-es después de -ch).' },
      { options: ['have', 'has', 'having'], answer: 1, tema: 'have-has', explica: 'Con she se usa has.' },
      { options: ['prepares', 'is preparing', 'prepare'], answer: 1, tema: 'presente-continuo', explica: '“Right now” = ahora mismo → presente continuo: is preparing.' },
      { options: ['has', 'have', 'is having'], answer: 0, tema: 'have-has', explica: 'have de posesión (tener una biblioteca) no va en continuo; con she → has.' },
      { options: ['read', 'reads', 'reading'], answer: 2, tema: 'love-ing', explica: 'Después de love va el verbo con -ing: loves reading.' },
      { options: ['herself', 'himself', 'yourself'], answer: 0, tema: 'reflexivos', explica: 'El sujeto es she → herself.' },
      { options: ['likes', 'like', 'liking'], answer: 1, tema: 'presente-s', explica: 'Her students = they → like, sin -s.' },
      { options: ['tell', 'tells', 'telling'], answer: 1, tema: 'presente-s', explica: 'Sujeto she → tells.' }
    ]
  },
  repaso: [
    { texto: 'My brother ___ in a factory.', options: ['work', 'works', 'working'], answer: 1, tema: 'presente-s', explica: 'my brother = he → works.' },
    { texto: 'Look! The students ___ to the library now.', options: ['go', 'are going', 'goes'], answer: 1, tema: 'presente-continuo', explica: '“Look!” y “now” → presente continuo.' },
    { texto: 'We ___ a maths exam on Friday.', options: ['has', 'have', 'having'], answer: 1, tema: 'have-has', explica: 'we → have.' },
    { texto: 'He enjoys ___ with his classmates.', options: ['study', 'studying', 'studies'], answer: 1, tema: 'love-ing', explica: 'enjoy + -ing.' },
    { texto: 'I prepare ___ for the exam every night.', options: ['myself', 'herself', 'themselves'], answer: 0, tema: 'reflexivos', explica: 'I → myself.' },
    { texto: 'The manager ___ a meeting right now.', options: ['has', 'is having', 'have'], answer: 1, tema: 'presente-continuo', explica: '“have a meeting” es una acción; con “right now” va en continuo.' },
    { texto: 'Does your boss ___ you leave early?', options: ['let', 'lets', 'letting'], answer: 0, tema: 'presente-s', explica: 'Después de does el verbo va en forma base: let.' },
    { texto: 'The children love ___ in the park.', options: ['play', 'playing', 'plays'], answer: 1, tema: 'love-ing', explica: 'love + -ing.' },
    { texto: 'She ___ the homework on the board every day.', options: ['write', 'writes', 'is writing'], answer: 1, tema: 'presente-s', explica: '“every day” = hábito → presente simple con -s.' },
    { texto: 'They are ___ for the interview.', options: ['prepare', 'preparing', 'prepares'], answer: 1, tema: 'presente-continuo', explica: 'are + verbo-ing.' },
    { texto: 'My colleagues and I ___ lunch together.', options: ['has', 'have', 'are have'], answer: 1, tema: 'have-has', explica: 'my colleagues and I = we → have.' },
    { texto: 'We help ___ with the timetable.', options: ['ourselves', 'themselves', 'myself'], answer: 0, tema: 'reflexivos', explica: 'we → ourselves.' }
  ]
});

// ---------- Tema 2: Pasado ----------
TOMDATA.addGrammar({
  id: 'pasado', titulo: 'Pasado simple y continuo, was/were y voz pasiva', desde: '2026-12-08', mes: '2026-12', alimenta: ['P4', 'P5', 'P5A', 'P6'], estado: 'pendiente de revisión',
  leccion: {
    prediccion: { q: '¿Cuál suena bien?', options: ['I born in 2009.', 'I was born in 2009.'], answer: 1, explica: 'en inglés “nacer” se dice con voz pasiva: was born.' },
    regla: `<p><b>Pasado simple</b>: acciones terminadas. Los regulares terminan en <b>-ed</b> (<i>worked, started</i>); los irregulares se aprenden (<i>went, had, got</i>). En negativa y pregunta se usa <b>did</b> + verbo base: <i>He didn't go. Did she pass?</i></p>
      <p><b>was / were</b>: was con I, he, she, it; were con you, we, they.</p>
      <p><b>Pasado continuo</b>: was / were + -ing, para una acción que estaba en progreso: <i>I was reading when you called.</i></p>
      <p><b>Voz pasiva básica</b>: was / were + participio: <i>She was born in 1990. The library was opened in 2010.</i></p>
      <p><b>Preposiciones de tiempo</b>: <b>in</b> + año o mes (in 1879, in March) · <b>on</b> + día o fecha (on Monday, on March 14th) · <b>at</b> + hora (at seven). <b>ago</b> = hace: two years ago.</p>`,
    ejemplos: [
      { en: 'Gabriel García Márquez {was born} {on} March 6th, 1927.', es: 'Gabriel García Márquez nació el 6 de marzo de 1927 (pasiva + on con fecha).' },
      { en: 'He {studied} in Bogotá and {worked} for a newspaper.', es: 'Estudió en Bogotá y trabajó para un periódico (pasado simple).' },
      { en: 'He {was living} in Mexico when he {finished} his most famous book.', es: 'Vivía en México cuando terminó su libro más famoso (pasado continuo + simple).' },
      { en: 'That book {was published} {in} 1967.', es: 'Ese libro fue publicado en 1967 (pasiva + in con año).' }
    ],
    error: { no: 'I born on 2009.', si: 'I was born in 2009.', porque: 'Faltan dos cosas: was (pasiva) y la preposición correcta: con año va in.' }
  },
  observacion: {
    titulo: 'Gabriela Mistral', genero: 'Biografía',
    texto: 'Gabriela Mistral {was born} {in} Chile {on} April 7th, 1889. She {worked} as a teacher for many years. When she {was teaching} in small towns, she {started} to write about children and the country. {In} 1945 she {got} the Nobel Prize in Literature. She {was} the first Latin American writer with this prize.',
    pregunta: { q: '¿Qué frase está en voz pasiva?', options: ['She worked as a teacher.', 'She was born in Chile.', 'She got the Nobel Prize.'], answer: 1, explica: 'was born = was + participio.' }
  },
  practica: {
    titulo: 'Maria Montessori',
    texto: 'Maria Montessori (1) born in Italy (2) August 31st, 1870. As a young woman, she (3) to be a doctor, and in 1896 she was one of the first women doctors in Italy. Later she (4) with children. Her first school (5) opened in Rome (6) 1907. When she (7) there, she created a new way to teach. Today, schools in many countries still (8) her ideas.',
    items: [
      { options: ['is', 'was', 'were'], answer: 1, tema: 'pasiva', explica: 'Nacer = pasiva: she was born.' },
      { options: ['on', 'in', 'at'], answer: 0, tema: 'prep-tiempo', explica: 'Fecha con día → on August 31st.' },
      { options: ['want', 'wanted', 'wanting'], answer: 1, tema: 'pasado-simple', explica: 'Acción terminada en el pasado → wanted.' },
      { options: ['work', 'worked', 'works'], answer: 1, tema: 'pasado-simple', explica: '“Later” en una biografía del pasado → worked.' },
      { options: ['was', 'were', 'is'], answer: 0, tema: 'pasiva', explica: 'Her first school (singular) → was opened.' },
      { options: ['on', 'at', 'in'], answer: 2, tema: 'prep-tiempo', explica: 'Con año va in: in 1907.' },
      { options: ['was working', 'were working', 'works'], answer: 0, tema: 'pasado-continuo', explica: 'Acción en progreso con she → was working.' },
      { options: ['use', 'used', 'uses'], answer: 0, tema: 'presente-s', explica: '“Today” = presente; schools (plural) → use.' }
    ]
  },
  repaso: [
    { texto: 'Einstein ___ born in Germany.', options: ['was', 'were', 'is'], answer: 0, tema: 'pasiva', explica: 'Einstein = he → was born.' },
    { texto: 'My parents ___ at home yesterday.', options: ['was', 'were', 'are'], answer: 1, tema: 'was-were', explica: 'my parents = they → were.' },
    { texto: 'She ___ the exam last week.', options: ['pass', 'passed', 'passes'], answer: 1, tema: 'pasado-simple', explica: '“last week” → pasado: passed.' },
    { texto: 'I ___ to the library two days ago.', options: ['go', 'went', 'gone'], answer: 1, tema: 'pasado-simple', explica: 'Pasado de go: went. gone es participio.' },
    { texto: 'We were watching TV when the boss ___.', options: ['call', 'called', 'calling'], answer: 1, tema: 'pasado-continuo', explica: 'Acción larga (were watching) interrumpida por una corta (called).' },
    { texto: 'The school was opened ___ 2010.', options: ['in', 'on', 'at'], answer: 0, tema: 'prep-tiempo', explica: 'Con año va in.' },
    { texto: 'The meeting started ___ nine.', options: ['in', 'on', 'at'], answer: 2, tema: 'prep-tiempo', explica: 'Con hora va at.' },
    { texto: 'He didn’t ___ his homework.', options: ['do', 'did', 'done'], answer: 0, tema: 'pasado-simple', explica: 'Después de didn’t el verbo va en forma base.' },
    { texto: 'The new library ___ opened by the principal.', options: ['was', 'were', 'is'], answer: 0, tema: 'pasiva', explica: 'Pasiva en pasado, sujeto singular → was opened.' },
    { texto: 'They ___ playing football at six yesterday.', options: ['was', 'were', 'are'], answer: 1, tema: 'pasado-continuo', explica: 'they → were playing.' },
    { texto: 'I had an interview ___ Monday.', options: ['in', 'on', 'at'], answer: 1, tema: 'prep-tiempo', explica: 'Con día de la semana va on.' },
    { texto: 'She got a scholarship three years ___.', options: ['ago', 'before', 'during'], answer: 0, tema: 'prep-tiempo', explica: 'hace + tiempo = tiempo + ago.' }
  ]
});

// ---------- Tema 3: Preposiciones de lugar ----------
TOMDATA.addGrammar({
  id: 'preposiciones', titulo: 'Preposiciones de lugar', desde: '2026-12-15', mes: '2026-12', alimenta: ['P1', 'P2', 'P7'], estado: 'pendiente de revisión',
  leccion: {
    prediccion: { q: '¿Cuál suena bien?', options: ['The book is in the table.', 'The book is on the table.'], answer: 1, explica: 'sobre una superficie se usa on. El “en” del español puede ser in, on o at.' },
    regla: `<p><b>in</b> = dentro de (in the classroom, in Bogotá) · <b>on</b> = sobre una superficie o en una calle (on the desk, on Park Street) · <b>at</b> = en un punto o lugar de actividad (at school, at the entrance).</p>
      <p><b>next to</b> = al lado de · <b>between</b> = entre dos cosas · <b>opposite</b> = frente a, al otro lado · <b>in front of</b> = delante de · <b>behind</b> = detrás de · <b>above</b> = encima de, sin tocar · <b>under</b> = debajo de · <b>near / nearby</b> = cerca · <b>inside / outside</b> = adentro / afuera.</p>`,
    ejemplos: [
      { en: 'The library is {next to} the principal’s office.', es: 'La biblioteca está al lado de la oficina del rector.' },
      { en: 'My desk is {between} the door and the window.', es: 'Mi pupitre está entre la puerta y la ventana.' },
      { en: 'There is a park {opposite} our school.', es: 'Hay un parque frente a nuestro colegio.' },
      { en: 'The teacher stands {in front of} the board.', es: 'La profesora se para delante del tablero.' }
    ],
    error: { no: 'I am in the entrance.', si: 'I am at the entrance.', porque: 'Para un punto de encuentro o de actividad se usa at, no in.' }
  },
  observacion: {
    titulo: 'Welcome to our school', genero: 'Aviso informativo',
    texto: 'Welcome to our school! The entrance is {on} Park Street. The office is {next to} the entrance, and the library is {opposite} the office. The classrooms are {above} the library. There is a big park {behind} the school, and there is a supermarket {nearby}. Please wait for your parents {inside} the school, not {outside}.',
    pregunta: { q: 'Según el texto, ¿dónde está la biblioteca?', options: ['Al lado de la entrada.', 'Frente a la oficina.', 'Detrás del colegio.'], answer: 1, explica: '“the library is opposite the office” = frente a la oficina.' }
  },
  practica: {
    titulo: 'The new City Library',
    texto: 'The new City Library is (1) the bank and the hospital, (2) Park Street. When you go in, the office is (3) you. Please put your bags (4) the table (5) the door. The books for children are (6) the office, in a small room. There is a nice park (7) the library, so you can read (8) when it is hot.',
    items: [
      { options: ['between', 'next', 'opposite'], answer: 0, tema: 'prep-lugar', explica: 'Entre dos lugares (the bank and the hospital) → between.' },
      { options: ['in', 'on', 'at'], answer: 1, tema: 'prep-lugar', explica: 'Con el nombre de una calle → on Park Street.' },
      { options: ['in front of', 'behind', 'between'], answer: 0, tema: 'prep-lugar', explica: 'in front of = delante de: la oficina está frente a ti al entrar.' },
      { options: ['on', 'in', 'at'], answer: 0, tema: 'prep-lugar', explica: 'Sobre una superficie → on the table.' },
      { options: ['next to', 'under', 'inside'], answer: 0, tema: 'prep-lugar', explica: 'La mesa está al lado de la puerta → next to.' },
      { options: ['behind', 'above', 'outside'], answer: 0, tema: 'prep-lugar', explica: 'En un cuarto pequeño detrás de la oficina → behind.' },
      { options: ['opposite', 'inside', 'under'], answer: 0, tema: 'prep-lugar', explica: 'Un parque al otro lado, frente a la biblioteca → opposite.' },
      { options: ['outside', 'inside', 'between'], answer: 0, tema: 'prep-lugar', explica: 'Si hace calor, se lee afuera, en el parque → outside.' }
    ]
  },
  repaso: [
    { texto: 'Your notebook is ___ the desk.', options: ['on', 'in', 'at'], answer: 0, tema: 'prep-lugar', explica: 'Sobre la superficie del pupitre → on.' },
    { texto: 'We have English ___ the classroom next to the library.', options: ['in', 'on', 'at'], answer: 0, tema: 'prep-lugar', explica: 'Dentro de un salón → in.' },
    { texto: 'Meet me ___ the entrance at seven.', options: ['at', 'in', 'on'], answer: 0, tema: 'prep-lugar', explica: 'Punto de encuentro → at.' },
    { texto: 'The board is ___ the students.', options: ['in front of', 'behind', 'under'], answer: 0, tema: 'prep-lugar', explica: 'Los estudiantes miran el tablero: está delante de ellos.' },
    { texto: 'The bank is ___ the supermarket and the hotel.', options: ['between', 'opposite', 'inside'], answer: 0, tema: 'prep-lugar', explica: 'Entre dos lugares → between.' },
    { texto: 'There is a beach ___. You can walk there.', options: ['nearby', 'above', 'inside'], answer: 0, tema: 'prep-lugar', explica: 'Se puede ir caminando: está cerca → nearby.' },
    { texto: 'The cat is sleeping ___ the bed.', options: ['under', 'between', 'opposite'], answer: 0, tema: 'prep-lugar', explica: 'Debajo de la cama → under.' },
    { texto: 'Please wait ___. The office is closed now.', options: ['outside', 'between', 'above'], answer: 0, tema: 'prep-lugar', explica: 'La oficina está cerrada: se espera afuera.' },
    { texto: 'The picture is ___ the door, not on it.', options: ['above', 'between', 'inside'], answer: 0, tema: 'prep-lugar', explica: 'Encima, sin tocar → above.' },
    { texto: 'My house is ___ the park. I can see the park from my window.', options: ['opposite', 'under', 'inside'], answer: 0, tema: 'prep-lugar', explica: 'Al otro lado de la calle, de frente → opposite.' },
    { texto: 'The employees eat lunch ___ the factory, in a big room.', options: ['inside', 'outside', 'above'], answer: 0, tema: 'prep-lugar', explica: 'En un cuarto de la fábrica → inside.' },
    { texto: 'The boss sits ___ me in meetings.', options: ['next to', 'between', 'above'], answer: 0, tema: 'prep-lugar', explica: 'Al lado de una persona → next to.' }
  ]
});
