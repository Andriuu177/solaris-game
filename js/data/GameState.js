/* =========================================================================
 *  CAPA DE DATOS  ·  GameState.js
 *  Estado global mutable del juego. Es la "única fuente de verdad".
 *  Según el modelado, ninguna capa superior altera variables de las naves
 *  directamente: todo pasa por este objeto compartido a través del main.
 *  Responsable sugerido: Merchan Danny (Diseño de niveles / datos)
 * ========================================================================= */

export const state = {
  // ---- Flujo de la partida ----
  gameRunning: false,
  gamePaused: false,
  currentLevel: 1,
  storyStage: 1,

  // ---- Control de tiempo ----
  levelStartTime: 0,
  remainingTime: 0,
  lastSpawnTime: 0,

  // ---- Combate y progresión ----
  score: 0,
  auraPoints: 0,
  playerLife: 100,
  siriusLife: 500,
  shieldActive: false,
  shieldHits: 0,
  doubleDamageActive: false,

  // ---- Entidades del dominio ----
  player: null,          // instancia de Phoenix (la asigna el main)
  enemies: [],
  playerBullets: [],
  enemyBullets: [],

  // ---- Elementos estéticos de fondo ----
  stars: [],
  bgObjects: [],

  // ---- Entrada del usuario (la escribe InputManager) ----
  keys: {},

  // ---- Administración ----
  creatorMode: false     // se activa con el código admin
};

/**
 * Reinicia únicamente las variables de combate/progresión.
 * Se usa al empezar el Episodio 1 (partida nueva), no entre niveles.
 */
export function resetCombatState(s = state) {
  s.playerLife = 100;
  s.siriusLife = 500;
  s.score = 0;
  s.auraPoints = 0;
  s.shieldActive = false;
  s.shieldHits = 0;
  s.doubleDamageActive = false;
}
