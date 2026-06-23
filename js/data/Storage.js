/* =========================================================================
 *  CAPA DE DATOS  ·  Storage.js
 *  Persistencia de puntuación máxima y progreso (episodio alcanzado).
 *  Usa localStorage del navegador. Todo va envuelto en try/catch para que
 *  el juego funcione aunque el almacenamiento esté deshabilitado.
 *  Responsable sugerido: Merchan Danny (Diseño de niveles / datos)
 * ========================================================================= */

const KEY_HIGHSCORE = "solaris_highscore";
const KEY_PROGRESS  = "solaris_progress";

export function saveHighScore(score) {
  try {
    if (score > loadHighScore()) {
      localStorage.setItem(KEY_HIGHSCORE, String(score));
    }
  } catch (e) { /* almacenamiento no disponible */ }
}

export function loadHighScore() {
  try {
    return parseInt(localStorage.getItem(KEY_HIGHSCORE)) || 0;
  } catch (e) {
    return 0;
  }
}

export function saveProgress(level) {
  try {
    if (level > loadProgress()) {
      localStorage.setItem(KEY_PROGRESS, String(level));
    }
  } catch (e) { /* almacenamiento no disponible */ }
}

export function loadProgress() {
  try {
    return parseInt(localStorage.getItem(KEY_PROGRESS)) || 1;
  } catch (e) {
    return 1;
  }
}

const KEY_LEADERBOARD = "solaris_leaderboard";

export function loadLeaderboard() {
  try {
    return JSON.parse(localStorage.getItem(KEY_LEADERBOARD)) || [];
  } catch (e) {
    return [];
  }
}

/** Guarda un puntaje con nombre y devuelve el top 10 ordenado. */
export function saveScore(name, score) {
  try {
    const lb = loadLeaderboard();
    lb.push({ name, score });
    lb.sort((a, b) => b.score - a.score);
    const top = lb.slice(0, 10);
    localStorage.setItem(KEY_LEADERBOARD, JSON.stringify(top));
    return top;
  } catch (e) {
    return [{ name, score }];
  }
}
