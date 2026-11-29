/* ==========================================================================
   registry.js — Registro de contenido.
   Los archivos de data/ llaman a estas funciones para agregar sus "packs".
   Así se puede agregar contenido nuevo (un mes, un tema) sin tocar el motor:
   basta con crear el archivo y agregar su <script> en index.html.
   ========================================================================== */
window.TOMDATA = {
  vocab: [],      // todas las palabras (núcleo, TOM, packs mensuales, palabras de gramática)
  packs: {},      // información de cada pack de vocabulario
  grammar: [],    // temas de gramática
  saber: [],      // ejercicios de las partes de la prueba
  lecturas: [],   // lecturas diarias (género de la prueba)

  slug(s) {
    return String(s).toLowerCase().replace(/[’']/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  },

  /** Agrega un pack de vocabulario. meta: { pack, titulo, desde, diagnostico?, viaGramatica? } */
  addVocab(meta, list) {
    this.packs[meta.pack] = Object.assign({ count: list.length }, meta);
    list.forEach((w, i) => {
      w.pack = meta.pack;
      w.order = i;
      if (meta.diagnostico) w.diag = true;
      if (meta.viaGramatica) w.viaGramatica = w.gram || true;
      if (!w.id) {
        const pre = w.type === 'irregular' ? 'irr:' : meta.pack === 'core' ? 'core:' : meta.pack === 'tom' ? 'tom:' : 'w:';
        w.id = pre + this.slug(w.en);
      }
      this.vocab.push(w);
    });
  },

  /** Agrega un tema de gramática (ver data/grammar/). */
  addGrammar(topic) { this.grammar.push(topic); },

  /** Agrega ejercicios de la prueba Saber (ver data/saber/). */
  addSaber(list) { list.forEach(e => this.saber.push(e)); },

  /** Agrega lecturas diarias. */
  addLecturas(list) { list.forEach(e => this.lecturas.push(e)); }
};
