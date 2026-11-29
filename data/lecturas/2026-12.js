/* ==========================================================================
   LECTURAS PUENTE · DICIEMBRE 2026
   Mismos géneros de la prueba (avisos, biografía, línea de tiempo, consejos),
   nunca cuentos. En diciembre y enero son cortas (60-120 palabras); se pueden
   apagar en Ajustes → "Lecturas puente".
   Preguntas de 3 opciones, con la misma forma de las Partes 2, 4, 5 y 7.
   Estado: pendiente de revisión.
   ========================================================================== */
TOMDATA.addLecturas([
  { id: 'lec_dic_01', tipoContenido: 'lectura', puente: true, desde: '2026-12-02', estado: 'pendiente de revisión',
    genero: 'Avisos (como la Parte 2)', titulo: 'On the school board',
    texto: 'Library: Return your books before Friday. The library is closed on Sundays.\n\nEnglish class: Practice the new words for twenty minutes every day. Write them in your notebook.\n\nMaths: The exam is on Tuesday. Bring a pencil, an eraser and a ruler.\n\nIs this your pencil case? It is blue, and it has two pens. It is in the office now.',
    preguntas: [
      { q: 'When must students return their books?', options: ['before Friday', 'on Sunday', 'on Tuesday'], answer: 0, tipo: 'literal', pista: 'Return your books before Friday', explica: 'Antes del viernes. Domingo y martes aparecen en el texto, pero para otras cosas.' },
      { q: 'What do students need for the maths exam?', options: ['a notebook and a pen', 'a pencil, an eraser and a ruler', 'a blue pencil case'], answer: 1, tipo: 'literal', pista: 'Bring a pencil, an eraser and a ruler', explica: 'Lápiz, borrador y regla.' },
      { q: 'Where is the blue pencil case now?', options: ['in the office', 'in the library', 'in the classroom'], answer: 0, tipo: 'literal', pista: 'It is in the office now', explica: 'Está en la oficina.' }
    ] },

  { id: 'lec_dic_02', tipoContenido: 'lectura', puente: true, desde: '2026-12-04', estado: 'pendiente de revisión',
    genero: 'Consejos (como la Parte 7)', titulo: 'Tips for your first job interview',
    texto: 'Your first job interview is important, so prepare yourself! Here are some tips.\n\nRead about the company before the interview. Practice your answers with a friend or with your family.\n\nOn the day, wear clean clothes and arrive early. Be nice to the staff.\n\nIn the interview, listen to the questions and answer them well. Talk about your experience and about the things you can do. Before you leave, say thank you.',
    preguntas: [
      { q: 'Before the interview, you should', options: ['read about the company.', 'talk to the staff.', 'say thank you.'], answer: 0, tipo: 'literal', pista: 'Read about the company before the interview', explica: 'Antes de la entrevista: leer sobre la empresa.' },
      { q: 'On the day of the interview, you should', options: ['wear your uniform.', 'arrive early.', 'call the manager.'], answer: 1, tipo: 'literal', pista: 'wear clean clothes and arrive early', explica: 'Llegar temprano.' },
      { q: 'This text is for people who', options: ['are looking for their first job.', 'are managers of a company.', 'want to study at a university.'], answer: 0, tipo: 'global', explica: 'Da consejos para la primera entrevista de trabajo.' }
    ],
    glosses: { tips: 'consejos' } },

  { id: 'lec_dic_03', tipoContenido: 'lectura', puente: true, desde: '2026-12-08', estado: 'pendiente de revisión',
    genero: 'Biografía (como la Parte 4)', titulo: 'Shakira',
    texto: 'Shakira is a famous singer from Colombia. She was born in Barranquilla on February 2nd, 1977. When she was a child, she loved singing and dancing. At 13, she had her first album.\n\nToday she sings in Spanish and English, and people all over the world know her songs. She also helps children: in 1997 she created a foundation for the education of poor children in Colombia.',
    preguntas: [
      { q: 'Shakira was born in', options: ['Bogotá.', 'Barranquilla.', 'Medellín.'], answer: 1, tipo: 'literal', pista: 'She was born in Barranquilla', explica: 'Nació en Barranquilla.' },
      { q: 'When she was a child, Shakira', options: ['liked music.', 'studied maths.', 'worked in a shop.'], answer: 0, tipo: 'parafrasis', pista: 'she loved singing and dancing', explica: '“loved singing and dancing” se parafrasea como “liked music”.' },
      { q: 'What does her foundation do?', options: ['It makes music for children.', 'It teaches dancing.', 'It helps poor children to study.'], answer: 2, tipo: 'parafrasis', pista: 'a foundation for the education of poor children', explica: '“education of poor children” = ayuda a niños pobres a estudiar.' }
    ],
    names: ['Shakira', 'Colombia', 'Barranquilla', 'Bogotá', 'Medellín'],
    glosses: { album: 'álbum', foundation: 'fundación' } },

  { id: 'lec_dic_04', tipoContenido: 'lectura', puente: true, desde: '2026-12-09', estado: 'pendiente de revisión',
    genero: 'Línea de tiempo (como la Parte 5)', titulo: 'Universities: a short history',
    texto: 'Universities are very old. Here are some important years in their history.\n1088: The first university in Europe opened in Bologna, Italy.\n1096: Students started to have lessons in Oxford, England.\n1580: The first university in Colombia opened in Bogotá.\n1867: The National University of Colombia opened. Today it is one of the biggest universities in the country.\nToday: Many students get a scholarship to study at a university for free.',
    preguntas: [
      { q: 'Where was the first university in Europe?', options: ['in England', 'in Italy', 'in Colombia'], answer: 1, tipo: 'literal', pista: 'The first university in Europe opened in Bologna, Italy', explica: 'En Bolonia, Italia.' },
      { q: 'What happened in 1580?', options: ['A university opened in Bogotá.', 'Students started lessons in Oxford.', 'The National University opened.'], answer: 0, tipo: 'literal', pista: 'The first university in Colombia opened in Bogotá', explica: 'Se abrió la primera universidad de Colombia, en Bogotá.' },
      { q: 'This text is mainly for people who', options: ['want to learn about universities.', 'want to work in a factory.', 'want to travel to Italy.'], answer: 0, tipo: 'global', explica: 'Cuenta la historia de las universidades.' }
    ],
    names: ['Europe', 'Bologna', 'Italy', 'Oxford', 'England', 'Colombia', 'Bogotá', 'National University'],
    glosses: { history: 'historia', mainly: 'principalmente' } }
]);
