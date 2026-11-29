/* ==========================================================================
   PRUEBA SABER · DICIEMBRE 2026 (semanas 1-2) — Partes 1, 2 y 3
   Vocabulario controlado: solo núcleo A1, TOM y las palabras de diciembre.
   Cada ejercicio se desbloquea solo cuando sus palabras están habilitadas
   para el estudiante (validator.js → ready). Por eso los de la Parte 1 se
   abren después que las de las Partes 2 y 3.
   target: palabra evaluada (si se falla, vuelve a la caja 0 de Leitner).
   Estado: pendiente de revisión.
   ========================================================================== */
TOMDATA.addSaber([

  // ================================================================ PARTE 1
  // p1_dic_00 usa solo palabras del núcleo A1: está listo desde el primer día.
  { id: 'p1_dic_00', part: '1', pack: '2026-12', estado: 'pendiente de revisión', titulo: 'At Home',
    palabras: ['bed', 'chair', 'door', 'garden', 'kitchen', 'phone', 'table', 'window'],
    ejemplo: { texto: 'You sleep in this at night.', answer: 'A' },
    items: [
      { texto: 'You cook food in this room.', answer: 'E', target: 'core:kitchen', explica: 'kitchen = cocina.' },
      { texto: 'You open this to go into the house.', answer: 'C', target: 'core:door', explica: 'door = puerta. window también se abre, pero no para entrar: es la trampa.' },
      { texto: 'You sit on this when you eat or study.', answer: 'B', target: 'core:chair', explica: 'chair = silla. En la mesa (table) no te sientas encima.' },
      { texto: 'This place at your house has plants and trees.', answer: 'D', target: 'core:garden', explica: 'garden = jardín.' },
      { texto: 'You call your friends with this.', answer: 'F', target: 'core:phone', explica: 'phone = teléfono.' }
    ] },
  { id: 'p1_dic_01', part: '1', pack: '2026-12', estado: 'pendiente de revisión', titulo: 'In the Classroom',
    palabras: ['board', 'desk', 'eraser', 'notebook', 'pencil case', 'ruler', 'timetable', 'uniform'],
    ejemplo: { texto: 'You write your class notes in it, and it has many pages.', answer: 'D' },
    items: [
      { texto: 'The teacher writes the homework on this, and all the students can see it.', answer: 'A', target: 'w:board', explica: 'board = tablero.' },
      { texto: 'You sit at this in class when you read and write.', answer: 'B', target: 'w:desk', explica: 'desk = pupitre.' },
      { texto: 'All the students in a school wear these clothes.', answer: 'H', target: 'w:uniform', explica: 'uniform = uniforme. “wear” (llevar puesto) es la clave.' },
      { texto: 'It shows the days and hours of your lessons.', answer: 'G', target: 'w:timetable', explica: 'timetable = horario.' },
      { texto: 'When you write something wrong with a pencil, you use this.', answer: 'C', target: 'w:eraser', explica: 'eraser = borrador. pencil case también tiene “pencil”: es la trampa.' }
    ],
    glosses: { notes: 'apuntes', pages: 'páginas' } },

  { id: 'p1_dic_02', part: '1', pack: '2026-12', estado: 'pendiente de revisión', titulo: 'At School',
    palabras: ['break', 'classmate', 'classroom', 'exam', 'homework', 'lesson', 'library', 'principal'],
    ejemplo: { texto: 'This is the room where you have your lessons.', answer: 'C' },
    items: [
      { texto: 'This person is the boss of all the teachers in a school.', answer: 'H', target: 'w:principal', explica: 'principal = rector.' },
      { texto: 'It is a quiet place with many books, and you can take them home.', answer: 'G', target: 'w:library', explica: 'library = biblioteca (no librería).' },
      { texto: 'In this short time, you eat fruit and talk with friends.', answer: 'A', target: 'w:break', explica: 'break = recreo, descanso.' },
      { texto: 'Your teacher gives you this work, and you do it at home.', answer: 'E', target: 'w:homework', explica: 'homework = tarea (home + work).' },
      { texto: 'This person is a student in your class, and you sit together.', answer: 'B', target: 'w:classmate', explica: 'classmate = compañero de clase.' }
    ] },

  { id: 'p1_dic_03', part: '1', pack: '2026-12', estado: 'pendiente de revisión', titulo: 'At the Office',
    palabras: ['boss', 'colleague', 'computer', 'customer', 'meeting', 'salary', 'shift', 'uniform'],
    ejemplo: { texto: 'This person tells you what to do at work.', answer: 'A' },
    items: [
      { texto: 'You get this money every month for your job.', answer: 'F', target: 'w:salary', explica: 'salary = salario.' },
      { texto: 'These are the hours of your work, in the day or at night.', answer: 'G', target: 'w:shift', explica: 'shift = turno.' },
      { texto: 'This person is not your boss, but you work with him or her every day.', answer: 'B', target: 'w:colleague', explica: 'colleague = colega. No es el jefe (boss): la trampa está en la misma frase.' },
      { texto: 'People come together in a room to talk about their work.', answer: 'E', target: 'w:meeting', explica: 'meeting = reunión.' },
      { texto: 'This person buys things in a shop.', answer: 'D', target: 'w:customer', explica: 'customer = cliente.' }
    ] },

  // ================================================================ PARTE 2
  // p2_dic_00 y p2_dic_04 usan solo palabras del núcleo A1: listos desde el primer día.
  { id: 'p2_dic_00', part: '2', pack: '2026-12', estado: 'pendiente de revisión', titulo: 'Avisos de todos los días',
    ejemplo: { aviso: 'Please do not swim here today.', options: ['at the beach', 'at the bank', 'at the cinema'], answer: 0 },
    items: [
      { aviso: 'Children under 5 eat free!', options: ['at a restaurant', 'at a school', 'at a bank'], answer: 0, explica: 'Niños que comen gratis: restaurante.' },
      { aviso: 'Buy one book, get one free.', options: ['at a park', 'at a shop', 'at a beach'], answer: 1, explica: 'Comprar un libro en oferta: tienda.' },
      { aviso: 'Do not use your phone. The film starts now.', options: ['at a cinema', 'at a zoo', 'at a hotel'], answer: 0, explica: 'La película empieza: cine.' },
      { aviso: 'Please do not give food to the fish.', options: ['at a supermarket', 'at a restaurant', 'at a zoo'], answer: 2, explica: 'No alimentar a los peces: zoológico (o acuario). “food” es la trampa.' },
      { aviso: 'Room with breakfast and free coffee all day.', options: ['at a school', 'at a hotel', 'at a hospital'], answer: 1, explica: 'Habitación con desayuno: hotel.' },
      { aviso: 'Doctors only. Please wait here.', options: ['at a hospital', 'at a bank', 'at a museum'], answer: 0, explica: 'Solo médicos: hospital.' },
      { aviso: 'Pay for your milk and bread here.', options: ['at a bank', 'at a supermarket', 'at a school'], answer: 1, explica: 'Leche y pan: supermercado. “Pay” es la trampa hacia el banco.' }
    ] },

  { id: 'p2_dic_04', part: '2', pack: '2026-12', estado: 'pendiente de revisión', titulo: 'Más avisos',
    ejemplo: { aviso: 'No dogs in the park after six.', options: ['at a park', 'at a bank', 'at a cinema'], answer: 0 },
    items: [
      { aviso: 'Watch the animals, but do not give them food.', options: ['at a zoo', 'at a restaurant', 'at a supermarket'], answer: 0, explica: 'Animales que se miran: zoológico.' },
      { aviso: 'Today: fish and rice for lunch.', options: ['at a beach', 'at a restaurant', 'at a bank'], answer: 1, explica: 'Menú del almuerzo: restaurante. “fish” es la trampa hacia la playa.' },
      { aviso: 'Do not take photos of the old pictures.', options: ['at a hotel', 'at a hospital', 'at a museum'], answer: 2, explica: 'Cuadros antiguos: museo.' },
      { aviso: 'Please sit down. The bus is moving.', options: ['on a bus', 'in a car', 'in a park'], answer: 0, explica: 'El bus está en movimiento: en el bus.' },
      { aviso: 'New phones and computers: 2x1 today!', options: ['at a school', 'at a shop', 'at a zoo'], answer: 1, explica: 'Oferta de celulares: tienda.' },
      { aviso: 'Students, wait for your parents here after school.', options: ['at a hotel', 'at a park', 'at a school'], answer: 2, explica: 'Estudiantes que esperan a sus padres: colegio.' },
      { aviso: 'Visit our big garden with old trees.', options: ['at a bank', 'at a park', 'at a supermarket'], answer: 1, explica: 'Jardín con árboles: parque.' }
    ] },
  { id: 'p2_dic_01', part: '2', pack: '2026-12', estado: 'pendiente de revisión', titulo: 'Avisos del barrio',
    ejemplo: { aviso: 'QUIET, PLEASE. Students are reading.', options: ['in a library', 'at a beach', 'at a zoo'], answer: 0 },
    items: [
      { aviso: 'Return your books before Friday.', options: ['in a cinema', 'in a library', 'in a bank'], answer: 1, explica: 'Los libros se devuelven en la biblioteca.' },
      { aviso: 'Hot bread every morning! CLOSED ON SUNDAYS.', options: ['at a zoo', 'in a bank', 'in a shop'], answer: 2, explica: 'Pan caliente cada mañana: una tienda (panadería).' },
      { aviso: 'PUSH. The doctor is in room 3.', options: ['at a hospital', 'at a school', 'at a hotel'], answer: 0, explica: '“doctor” indica hospital. “room” es la trampa hacia el hotel.' },
      { aviso: 'Please check your answers before you give your exam to the teacher.', options: ['in an office', 'in a classroom', 'in a kitchen'], answer: 1, explica: 'Un examen que se entrega al profesor: salón de clase.' },
      { aviso: 'ENTRANCE. Parents, please go to the office first.', options: ['at a school', 'at a beach', 'at a park'], answer: 0, explica: 'Padres que van a la oficina: colegio.' },
      { aviso: 'Do not give food to the animals.', options: ['at a restaurant', 'at a zoo', 'in a kitchen'], answer: 1, explica: 'Animales: zoológico. “food” es la trampa hacia el restaurante.' },
      { aviso: 'Students: wear your uniform on Monday.', options: ['at a hotel', 'at a school', 'at a hospital'], answer: 1, explica: 'Estudiantes y uniforme: colegio.' }
    ] },

  { id: 'p2_dic_02', part: '2', pack: '2026-12', estado: 'pendiente de revisión', titulo: 'Avisos en el trabajo',
    ejemplo: { aviso: 'STAFF ONLY. Customers, please wait here.', options: ['in a shop', 'on a beach', 'in a park'], answer: 0 },
    items: [
      { aviso: 'EXIT. Do not use this door in a fire.', options: ['in a garden', 'in a cinema', 'on a beach'], answer: 1, explica: 'Una puerta de salida de emergencia: un edificio como el cine.' },
      { aviso: 'Employees: please wear your uniform in the kitchen.', options: ['in a restaurant', 'in a library', 'in a museum'], answer: 0, explica: 'Empleados con uniforme en la cocina: restaurante.' },
      { aviso: 'Night shift starts at ten.', options: ['at a beach', 'in a park', 'in a factory'], answer: 2, explica: 'Turno de noche: un lugar de trabajo como la fábrica.' },
      { aviso: 'Meeting with the manager in room 2 at nine.', options: ['at a zoo', 'in an office', 'in a supermarket'], answer: 1, explica: 'Reunión con el gerente: oficina.' },
      { aviso: 'PULL. Customers, please ask for your money at window 3.', options: ['at a bank', 'at a cinema', 'at a library'], answer: 0, explica: 'Pedir dinero en una ventanilla: banco.' },
      { aviso: 'We need two cooks. Interviews on Friday.', options: ['at a hospital', 'at a school', 'at a restaurant'], answer: 2, explica: 'Se necesitan cocineros (cooks): restaurante.' },
      { aviso: 'Free coffee for all our customers.', options: ['in a classroom', 'in a shop', 'in a factory'], answer: 1, explica: 'Clientes (customers): tienda.' }
    ] },

  { id: 'p2_dic_03', part: '2', pack: '2026-12', estado: 'pendiente de revisión', titulo: 'Avisos de la ciudad',
    ejemplo: { aviso: 'Today: maths exam in room 4. Bring a pencil.', options: ['at a school', 'at a bank', 'at a cinema'], answer: 0 },
    items: [
      { aviso: 'Please do not swim after six.', options: ['at the beach', 'at the zoo', 'at the library'], answer: 0, explica: 'Nadar: playa.' },
      { aviso: 'New books for children every Monday!', options: ['at a hospital', 'at a library', 'at a bank'], answer: 1, explica: 'Libros nuevos: biblioteca.' },
      { aviso: 'Watch the new Panda film at seven!', options: ['at a zoo', 'at a park', 'at a cinema'], answer: 2, explica: 'Ver una película: cine. “Panda” es la trampa hacia el zoológico.' },
      { aviso: 'Rooms with breakfast for two people.', options: ['at a hotel', 'at a school', 'at a hospital'], answer: 0, explica: 'Habitaciones con desayuno: hotel.' },
      { aviso: 'Students: return your notebooks to the teacher today.', options: ['at a factory', 'at a school', 'at a bank'], answer: 1, explica: 'Estudiantes y profesor: colegio.' },
      { aviso: 'Buy two apples, get one free!', options: ['at a museum', 'at a supermarket', 'at a restaurant'], answer: 1, explica: 'Comprar manzanas en oferta: supermercado.' },
      { aviso: 'Please be quiet. Babies are sleeping.', options: ['in a cinema', 'in a hospital', 'in a library'], answer: 1, explica: 'Bebés durmiendo: hospital. “quiet” es la trampa hacia la biblioteca.' }
    ],
    names: ['Panda'] },

  // ================================================================ PARTE 3
  // p3_dic_00 y p3_dic_04 usan solo palabras del núcleo A1: listos desde el primer día.
  { id: 'p3_dic_00', part: '3', pack: '2026-12', estado: 'pendiente de revisión', titulo: 'Conversaciones de todos los días',
    ejemplo: { dice: 'Good morning! How are you?', options: ['Fine, thanks.', 'It’s ten.', 'Yes, please.'], answer: 0 },
    items: [
      { dice: 'Would you like some coffee?', options: ['Yes, please.', 'I’m a teacher.', 'It’s Monday.'], answer: 0, funcion: 'ofrecer', explica: 'A un ofrecimiento: “Sí, por favor”.' },
      { dice: 'Where is the bank?', options: ['At nine.', 'Near the park.', 'With my mother.'], answer: 1, funcion: 'preguntar un lugar', explica: '“Where” pide un lugar: cerca del parque.' },
      { dice: 'What’s your favorite food?', options: ['In the kitchen.', 'Every day.', 'Rice and fish.'], answer: 2, funcion: 'preguntar un gusto', explica: 'Se pregunta por una comida.' },
      { dice: 'I have a new dog!', options: ['How old is it?', 'I’m sorry.', 'It’s my house.'], answer: 0, funcion: 'contar una noticia', explica: 'Se muestra interés con una pregunta sobre el perro.' },
      { dice: 'Can you help me, please?', options: ['I can swim.', 'Yes, what is it?', 'No, it’s free.'], answer: 1, funcion: 'pedir ayuda', explica: '“Sí, ¿qué pasa?”. “I can swim” repite can pero no responde.' },
      { dice: 'Thank you for the cake!', options: ['Happy birthday.', 'It’s my party.', 'You’re welcome.'], answer: 2, funcion: 'agradecer', explica: 'A un “gracias” se responde “De nada”.' }
    ] },

  { id: 'p3_dic_04', part: '3', pack: '2026-12', estado: 'pendiente de revisión', titulo: 'Más conversaciones',
    ejemplo: { dice: 'What time is it?', options: ['It’s seven.', 'It’s Monday.', 'It’s hot.'], answer: 0 },
    items: [
      { dice: 'I’m very tired.', options: ['Go to bed early.', 'It’s a big bed.', 'I’m a doctor.'], answer: 0, funcion: 'expresar un estado', explica: 'Un consejo para alguien cansado: “Acuéstate temprano”.' },
      { dice: 'How old is your sister?', options: ['She’s tall.', 'She’s twelve.', 'She’s at school.'], answer: 1, funcion: 'preguntar la edad', explica: '“How old” pide la edad.' },
      { dice: 'Let’s watch a film this evening.', options: ['Last year.', 'It’s my phone.', 'Good idea!'], answer: 2, funcion: 'invitar', explica: 'A una invitación: “¡Buena idea!”.' },
      { dice: 'Is this your bag?', options: ['Yes, it’s mine.', 'Yes, I am.', 'No, he isn’t.'], answer: 0, funcion: 'preguntar', explica: '“Sí, es mía”. “Yes, I am” no responde a “Is this…?”.' },
      { dice: 'Where do you live?', options: ['Every morning.', 'In a small town.', 'I’m fine.'], answer: 1, funcion: 'preguntar un lugar', explica: '“Where” pide un lugar.' },
      { dice: 'My grandmother is in the hospital.', options: ['Happy birthday!', 'It’s a big hospital.', 'I’m sorry.'], answer: 2, funcion: 'contar algo malo', explica: 'Ante una mala noticia: “Lo siento”.' }
    ] },
  { id: 'p3_dic_01', part: '3', pack: '2026-12', estado: 'pendiente de revisión', titulo: 'Conversaciones en el colegio',
    ejemplo: { dice: 'How are things at your new school?', options: ['Not bad.', 'Too long.', 'Nothing.'], answer: 0 },
    items: [
      { dice: 'I love dancing on Saturdays.', options: ['Me too.', 'Yes, it is.', 'At school.'], answer: 0, funcion: 'contar un gusto', target: 'w:me-too', explica: 'Para decir que te pasa lo mismo: “Yo también”.' },
      { dice: 'Can you help me with my homework?', options: ['It’s difficult.', 'Sure!', 'Yesterday.'], answer: 1, funcion: 'pedir ayuda', target: 'w:sure', explica: 'A un pedido se responde aceptando: “¡Claro!”.' },
      { dice: 'I’m very hungry.', options: ['I’m fine.', 'Let’s cook something.', 'It’s a big kitchen.'], answer: 1, funcion: 'expresar necesidad', explica: 'Si alguien tiene hambre, se ofrece una solución: “Cocinemos algo”.' },
      { dice: 'Would you like some juice?', options: ['Yes, please.', 'I’m a student.', 'It’s yellow.'], answer: 0, funcion: 'ofrecer', explica: 'A un ofrecimiento: “Sí, por favor”.' },
      { dice: 'Where is my pencil case?', options: ['It’s on your desk.', 'It’s new.', 'At nine.'], answer: 0, funcion: 'preguntar un lugar', explica: '“Where” pide un lugar.' },
      { dice: 'My sister has a new job.', options: ['How old is it?', 'That’s great!', 'Never.'], answer: 1, funcion: 'contar una noticia', explica: 'A una buena noticia: “¡Qué bien!”.' }
    ] },

  { id: 'p3_dic_02', part: '3', pack: '2026-12', estado: 'pendiente de revisión', titulo: 'Conversaciones con amigos',
    ejemplo: { dice: 'I can’t come to your party.', options: ['What a pity!', 'Yes, I can.', 'Good morning.'], answer: 0 },
    items: [
      { dice: 'Sorry, I don’t have your book today.', options: ['Never mind.', 'Me too.', 'It’s a library.'], answer: 0, funcion: 'disculparse', target: 'w:never-mind', explica: 'A una disculpa: “No importa”.' },
      { dice: 'Do you want to study together after the lesson?', options: ['I’m in the classroom.', 'Sure!', 'Not bad.'], answer: 1, funcion: 'invitar', explica: 'A una invitación: “¡Claro!”.' },
      { dice: 'I passed my maths exam!', options: ['What a pity!', 'Well done!', 'Never mind.'], answer: 1, funcion: 'contar un logro', explica: 'A un logro: “¡Bien hecho!”. What a pity es para malas noticias.' },
      { dice: 'Is the library open today?', options: ['No, it’s closed.', 'Yes, it’s quiet.', 'It has many books.'], answer: 0, funcion: 'preguntar', explica: 'Se pregunta si está abierta: la respuesta dice que está cerrada.' },
      { dice: 'How was the interview?', options: ['At ten.', 'Not bad, thanks.', 'With the manager.'], answer: 1, funcion: 'preguntar cómo fue', target: 'w:not-bad', explica: '“How was…?” pide una opinión: “Nada mal, gracias”.' },
      { dice: 'My boss doesn’t let me leave early.', options: ['That’s a pity.', 'Let’s go.', 'He is early.'], answer: 0, funcion: 'quejarse', explica: 'Ante una queja: “Qué lástima”.' }
    ] },

  { id: 'p3_dic_03', part: '3', pack: '2026-12', estado: 'pendiente de revisión', titulo: 'Conversaciones en el trabajo',
    ejemplo: { dice: 'Hi, I’m the new employee.', options: ['Welcome!', 'Goodbye.', 'It’s new.'], answer: 0 },
    items: [
      { dice: 'Can I use your computer for a minute?', options: ['Sure, no problem.', 'It’s very fast.', 'At the office.'], answer: 0, funcion: 'pedir', explica: 'A un pedido: “Claro, no hay problema”.' },
      { dice: 'I start the night shift today.', options: ['It’s very early.', 'Me too! Let’s go.', 'What a nice office.'], answer: 1, funcion: 'contar algo', explica: '“Yo también” y una propuesta de ir juntos.' },
      { dice: 'We have a meeting with the manager at nine.', options: ['Nine people.', 'I’m a manager.', 'OK, I’ll be there.'], answer: 2, funcion: 'informar', explica: 'A un aviso de reunión: “Bien, allá estaré”.' },
      { dice: 'My salary is very low.', options: ['That’s a pity.', 'Thank you.', 'It’s my job.'], answer: 0, funcion: 'quejarse', explica: 'Ante una queja: “Qué lástima”.' },
      { dice: 'Sorry, I’m late for the interview.', options: ['On Friday.', 'Never mind. Sit down.', 'Me too.'], answer: 1, funcion: 'disculparse', explica: 'A una disculpa: “No importa. Siéntese”.' },
      { dice: 'Do you have any experience?', options: ['No, thank you.', 'Yes, I’m tired.', 'Yes, in a factory.'], answer: 2, funcion: 'preguntar', explica: 'Se pregunta por experiencia: “Sí, en una fábrica”.' }
    ] }
]);
