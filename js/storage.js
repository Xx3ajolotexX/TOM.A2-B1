/* ==========================================================================
   storage.js — Progreso del estudiante en localStorage.
   Todo va dentro de try/catch: si el navegador bloquea el almacenamiento,
   la app sigue funcionando en memoria y muestra un aviso.
   El progreso vive SOLO en este dispositivo. Para pasarlo a otro celular,
   usa Ajustes → Exportar copia / Importar copia.
   ========================================================================== */
window.S = (function () {
  const KEY = 'tomSaber_v1';
  let ok = true;

  function fresh() {
    return {
      version: 1,
      creado: U.today(),
      words: {},          // id → registro Leitner (ver srs.js)
      queue: [],          // palabras marcadas como desconocidas: se enseñan primero
      diag: null,         // estado del diagnóstico de la Fase 0
      grammar: {},        // id del tema → progreso de la lección
      saber: { done: {}, errors: [], rot: 0, sims: [] },
      lecturas: { done: {} },
      game: { xp: 0, coins: 0, runes: 0, streak: 0, best: 0, lastDay: null, weeks: {} },
      sessions: {},       // fecha → bloques hechos
      settings: { lecturaPuente: true, confianza: true, partesManual: {}, packsManual: {}, hora: '19:00' }
    };
  }

  let state = fresh();

  function load() {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) {
        const data = JSON.parse(raw);
        state = Object.assign(fresh(), data);
        state.settings = Object.assign(fresh().settings, data.settings || {});
        state.saber = Object.assign(fresh().saber, data.saber || {});
        state.game = Object.assign(fresh().game, data.game || {});
      }
    } catch (e) {
      ok = false;
      console.warn('No se pudo leer el progreso', e);
    }
    return state;
  }

  function save() {
    try {
      localStorage.setItem(KEY, JSON.stringify(state));
      ok = true;
    } catch (e) {
      ok = false;
      console.warn('No se pudo guardar el progreso', e);
    }
  }

  function reset() {
    state = fresh();
    try { localStorage.removeItem(KEY); } catch (e) { /* nada */ }
    save();
  }

  /** Descarga una copia del progreso como archivo .json */
  function exportFile() {
    try {
      const blob = new Blob([JSON.stringify(state)], { type: 'application/json' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = `progreso-saber-${U.today()}.json`;
      document.body.appendChild(a); a.click(); a.remove();
      return true;
    } catch (e) { return false; }
  }

  /** Reemplaza el progreso con el de un archivo .json exportado antes. */
  function importText(text) {
    try {
      const data = JSON.parse(text);
      if (!data || data.version !== 1 || !data.words) return false;
      state = Object.assign(fresh(), data);
      save();
      return true;
    } catch (e) { return false; }
  }

  return {
    load, save, reset, exportFile, importText,
    get state() { return state; },
    get ok() { return ok; }
  };
})();
