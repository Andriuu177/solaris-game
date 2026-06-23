/* =========================================================================
 *  CAPA DE LÓGICA DE JUEGO  ·  GameLoop.js
 *  Bucle principal (requestAnimationFrame). Orquesta, en orden, las llamadas
 *  a las demás capas en cada fotograma:
 *    1) calcula tiempo restante y transiciones de nivel
 *    2) presentación: fondo + HUD (texto)
 *    3) dominio: jugador, IA enemiga, combate/colisiones
 *    4) presentación: HUD sobre el lienzo
 *  Responsable sugerido: Paredes Carlos (Líder / integración)
 * ========================================================================= */

import { LEVEL_TIMES } from "../data/Config.js";

export class GameLoop {
  constructor(deps) {
    // deps: { ctx, state, levelManager, combat, weapon, renderer, hud,
    //         onVictory, onDefeat }
    Object.assign(this, deps);
    this._tick = this._tick.bind(this);
  }

  start() {
    requestAnimationFrame(this._tick);
  }

  _tick() {
    const s = this.state;
    if (!s.gameRunning || s.gamePaused) return;

    s.remainingTime = s.levelStartTime + LEVEL_TIMES[s.currentLevel] - Date.now();

    // ---- Transiciones de nivel ----
    if (s.currentLevel < 4) {
      if (s.remainingTime <= 5000) { s.enemies = []; s.enemyBullets = []; } // limpia naves y balas: evita morir en la transición
      if (s.remainingTime <= 2000) s.player.autoAscend = true;
      if (s.remainingTime <= 0) {
        this.levelManager.startLevel(s, s.currentLevel + 1);
        requestAnimationFrame(this._tick);
        return;
      }
    } else if (s.siriusLife <= 0) {
      s.gameRunning = false;
      this.onVictory();
      return;
    }

    // ---- Presentación: fondo + HUD textual ----
    this.renderer.drawBackground(this.ctx, s);
    this.hud.updateDom(s);

    // ---- Dominio: jugador ----
    s.player.update(s, this.weapon);
    s.player.draw(this.ctx, s);

    // ---- Lógica: generación de enemigos ----
    if (!s.player.autoAscend) {
      if (s.currentLevel < 4 && s.remainingTime > 5000) this.levelManager.spawn(s);
      else if (s.currentLevel === 4) this.levelManager.spawn(s);
    }

    // ---- Dominio: IA enemiga + render de cada nave ----
    s.enemies.forEach((e) => {
      e.update(s);
      e.draw(this.ctx);
    });

    // ---- Dominio: combate, colisiones y proyectiles ----
    this.combat.update(s, this.ctx);

    // ---- Presentación: HUD sobre el lienzo ----
    this.hud.drawCanvas(this.ctx, s);

    // ---- Derrota ----
    if (s.playerLife <= 0) {
      this.onDefeat();
      return;
    }

    requestAnimationFrame(this._tick);
  }
}
