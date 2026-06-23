/* =========================================================================
 *  CAPA DE DATOS  ·  Config.js
 *  Constantes y parámetros de balance del juego "Solaris Edge".
 *  No contiene lógica: solo datos inmutables que el resto de capas consulta.
 *  Responsable sugerido: Merchan Danny (Diseño de niveles / datos)
 * ========================================================================= */

// Dimensiones del lienzo de juego
export const CANVAS = { W: 800, H: 600 };

// Credencial del "Modo Creador Total" (desbloqueo forzado de niveles)
// Definido en el Modelado del Sistema (sección Seguridad/administración).
export const ADMIN_CODE = "1234";

// Umbral máximo de puntos de Aura-7
export const SCORE_LIMIT = 1000;

// Duración de cada episodio en milisegundos. El nivel 4 es "infinito"
// porque termina cuando se derrota a Sirius, no por tiempo.
export const LEVEL_TIMES = { 1: 60000, 2: 60000, 3: 60000, 4: 999999 };

// Configuración de cada rango enemigo: color, vida, puntos y velocidad.
//   c   -> color del sprite
//   hp  -> vida
//   pts -> puntos otorgados al destruirlo
//   spd -> velocidad de descenso
export const ENEMY_CONFIG = {
  Delta:  { c: "red",     hp: 15,  pts: 10,  spd: 2.2 },
  Gamma:  { c: "yellow",  hp: 30,  pts: 25,  spd: 1.8 },
  Beta:   { c: "#00ff00", hp: 60,  pts: 50,  spd: 1.4 },
  Sirius: { c: "#ff00ff", hp: 500, pts: 500, spd: 2.5 }
};

// Costos y efectos de las habilidades especiales (Aura-7).
export const ABILITY = {
  DOUBLE_DAMAGE: { cost: 250, duration: 5000 }, // tecla Q
  SHIELD:        { cost: 500, hits: 3 }         // tecla E
};
