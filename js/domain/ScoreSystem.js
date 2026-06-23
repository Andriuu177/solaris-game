/* =========================================================================
 *  CAPA DE DOMINIO  ·  ScoreSystem.js
 *  Sistema de puntuación. Suma puntos y recarga el Aura-7 al destruir
 *  enemigos, respetando el umbral máximo de 1000 (SCORE_LIMIT).
 *  Responsable sugerido: Geovanny Calle (Desarrollo de niveles / dominio)
 * ========================================================================= */

import { SCORE_LIMIT } from "../data/Config.js";

export class ScoreSystem {
  /**
   * Otorga puntos por un enemigo destruido y recarga Aura-7.
   * @param {object} state
   * @param {number} pts  puntos del rango destruido
   */
  award(state, pts) {
    state.score += pts;
    state.auraPoints = Math.min(SCORE_LIMIT, state.auraPoints + pts);
  }
}
