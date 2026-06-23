/* =========================================================================
 *  CAPA DE DOMINIO  ·  CombatSystem.js
 *  Motor de físicas + colisiones + sistema de combate + defensa (escudo).
 *  - Mueve los proyectiles del jugador y de los enemigos.
 *  - Detecta impactos (distancia euclídea con Math.hypot).
 *  - Aplica daño, destruye enemigos y delega los puntos en ScoreSystem.
 *  - Resuelve el escudo: absorbe hasta 3 impactos antes de restar vida.
 *  Responsable sugerido: Geovanny Calle (Desarrollo de niveles / dominio)
 * ========================================================================= */

import { CANVAS } from "../data/Config.js";

export class CombatSystem {
  /** @param {ScoreSystem} scoreSystem */
  constructor(scoreSystem) {
    this.score = scoreSystem;
  }

  /**
   * Ejecuta una iteración de física/combate y dibuja los proyectiles.
   * @param {object} state
   * @param {CanvasRenderingContext2D} ctx
   */
  update(state, ctx) {
    // ---- Impactos de balas del jugador contra enemigos ----
    state.enemies.forEach((e, i) => {
      state.playerBullets.forEach((b, bi) => {
        if (Math.hypot(b.x - e.x, b.y - e.y) < 30) {
          e.hp -= b.dmg;
          if (e.type === "Sirius") {
            state.siriusLife = Math.max(0, state.siriusLife - b.dmg);
          }
          state.playerBullets.splice(bi, 1);
          if (e.hp <= 0 && e.type !== "Sirius") {
            this.score.award(state, e.config.pts);
            state.enemies.splice(i, 1);
          }
        }
      });
      // Limpia enemigos que salieron por abajo
      if (e.y > CANVAS.H + 50) state.enemies.splice(i, 1);
    });

    // ---- Movimiento y render de balas del jugador ----
    state.playerBullets.forEach((b, i) => {
      b.x += b.vx;
      b.y += b.vy;
      ctx.fillStyle = b.color;
      ctx.fillRect(b.x - 2, b.y, 4, 10);
      if (b.y < -20) state.playerBullets.splice(i, 1);
    });

    // ---- Balas enemigas + impacto al jugador (con escudo) ----
    state.enemyBullets.forEach((b, i) => {
      b.x += b.vx;
      b.y += b.vy;
      ctx.fillStyle = b.color;
      ctx.beginPath();
      ctx.arc(b.x, b.y, 4, 0, Math.PI * 2);
      ctx.fill();

      if (!state.player.autoAscend && Math.hypot(b.x - state.player.x, b.y - state.player.y) < 22) {
        if (state.shieldActive) {
          state.shieldHits--;
          if (state.shieldHits <= 0) state.shieldActive = false;
        } else {
          state.playerLife -= 5;
        }
        state.enemyBullets.splice(i, 1);
      }
      if (b.y > 620) state.enemyBullets.splice(i, 1);
    });
  }
}
