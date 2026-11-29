/* ==========================================================================
   Calendario de la app (plan, sección "Calendario por fases").
   El profesor puede cambiar estas fechas sin tocar el motor.
   Las partes también se pueden activar antes desde Ajustes.
   ========================================================================== */
window.TOMCONFIG = {
  fases: {
    fase0: '2026-11-27', // diagnóstico y simulacro de entrada
    fase1: '2026-12-01', // diciembre
    fase2: '2027-01-01', // enero a abril
    fase3: '2027-05-01'  // simulacros completos
  },
  // Fecha en que se abre cada parte de la prueba
  partes: {
    '1': '2026-12-01', '2': '2026-12-01', '3': '2026-12-01',
    '4': '2027-01-01', '5': '2027-01-01', '5A': '2027-01-01',
    '6': '2027-02-01',
    '7': '2027-03-01'
  },
  metas: { vocab: '2027-04-30', fin: '2027-06-30' }
};
