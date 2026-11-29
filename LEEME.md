# Trials of Mastery · Saber 11 English

App de práctica diaria para la prueba Saber 11 de Inglés. Funciona en el celular, sin internet después de cargarla, sin servidor y sin claves de API.

## Cómo publicarla en GitHub Pages

1. Crea un repositorio nuevo en GitHub (por ejemplo `saber11`).
2. Sube **todo el contenido de esta carpeta** (`index.html`, `css/`, `js/`, `data/`) a la raíz del repositorio.
3. En el repositorio: **Settings → Pages → Branch: main / (root) → Save**.
4. En uno o dos minutos la app queda en `https://TU-USUARIO.github.io/saber11/`.

También funciona abriendo `index.html` con doble clic, pero así algunos navegadores no guardan el progreso entre sesiones. Para usarla a diario es mejor la versión publicada.

## Cómo está organizada

| Carpeta | Qué tiene |
| --- | --- |
| `data/config.js` | Fechas de las fases y de apertura de cada parte |
| `data/vocab/` | Vocabulario: núcleo A1, TOM limpio y un pack por mes |
| `data/grammar/` | Lecciones de gramática y sus palabras funcionales |
| `data/saber/` | Ejercicios de las partes de la prueba (`fase0.js` = simulacro de entrada) |
| `data/lecturas/` | Lecturas diarias |
| `js/` | El motor (no hace falta tocarlo para agregar contenido) |

## Cómo agregar el pack de un mes

1. Copia `data/vocab/2026-12.js` como `data/vocab/2027-01.js` y cambia `pack`, `desde` y las palabras.
2. Haz lo mismo con `data/grammar/`, `data/saber/` y `data/lecturas/`.
3. Agrega las líneas `<script src="data/…">` en `index.html`, junto a las de diciembre.
4. Abre la app → **Ajustes → Revisión del contenido**: cada ejercicio dice si cumple la ficha técnica de su parte y qué palabras faltan en las listas.

## Para el profesor

- **Ajustes → Fecha de prueba** simula otro día, para revisar cómo se abren las partes y los packs. Bórrala para volver a la fecha real.
- Todo el contenido generado dice `estado: 'pendiente de revisión'`. Cuando lo apruebes, cámbialo a `'aprobado'`.
- El progreso vive en cada celular. **Ajustes → Exportar copia** lo pasa a otro dispositivo.
