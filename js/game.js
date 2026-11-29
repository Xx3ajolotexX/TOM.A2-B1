/* ==========================================================================
   game.js — Mecánicas de Trials of Mastery: XP, monedas, runas, rachas y niveles.
   Niveles (tiempo por ronda de 10 preguntas y vidas), según palabras en verde.
   ========================================================================== */
window.GAME = (function () {
  const LEVELS = [
    { name: 'Awakening', min: 0,   time: 90, lives: 5, icon: '🌅' },
    { name: 'Runes',     min: 100, time: 80, lives: 5, icon: '🔮' },
    { name: 'Adept',     min: 200, time: 70, lives: 4, icon: '📜' },
    { name: 'Guardian',  min: 300, time: 60, lives: 4, icon: '🛡️' },
    { name: 'Spells',    min: 450, time: 50, lives: 3, icon: '✨' },
    { name: 'Master',    min: 600, time: 50, lives: 3, icon: '🧙' },
    { name: 'Elder',     min: 750, time: 50, lives: 2, icon: '🐉' }
  ];
  const MILESTONES = { 3: 5, 5: 10, 7: 15, 10: 25 };
  const g = () => S.state.game;
  let toastFn = null;

  function level() {
    // Solo cuentan las palabras que el estudiante ha demostrado (no las supuestas del diagnóstico).
    let green = 0;
    for (const [id, r] of Object.entries(S.state.words)) if (r.src !== 'assumed' && SRS.color(id) === 'verde') green++;
    let L = LEVELS[0];
    for (const x of LEVELS) if (green >= x.min) L = x;
    const next = LEVELS[LEVELS.indexOf(L) + 1];
    return Object.assign({ green, next }, L);
  }

  function addXP(n) { g().xp += n; }
  function onCorrect(streak) {
    addXP(10);
    if (MILESTONES[streak]) {
      g().coins += MILESTONES[streak];
      if (toastFn) toastFn(`🔥 Racha de ${streak}: +${MILESTONES[streak]} monedas`);
    }
  }

  /** Se llama al terminar la sesión del día. Actualiza la racha diaria y las runas semanales. */
  function sessionDone(date) {
    const G = g();
    if (G.lastDay === date) return;
    // El domingo es descanso: no rompe la racha.
    let prev = U.addDays(date, -1);
    if (U.dow(prev) === 0) prev = U.addDays(prev, -1);
    G.streak = (G.lastDay === prev || G.lastDay === U.addDays(date, -1)) ? G.streak + 1 : 1;
    G.best = Math.max(G.best, G.streak);
    G.lastDay = date;
    addXP(50);
    // Runa: 5 sesiones completas de lunes a viernes en la misma semana.
    const monday = U.addDays(date, -((U.dow(date) + 6) % 7));
    G.weeks[monday] = (G.weeks[monday] || 0) + (U.dow(date) >= 1 && U.dow(date) <= 5 ? 1 : 0);
    if (G.weeks[monday] === 5) { G.runes++; if (toastFn) toastFn('🔷 ¡Semana completa! Ganaste una runa.'); }
  }

  return { LEVELS, level, addXP, onCorrect, sessionDone, setToast: f => (toastFn = f) };
})();
