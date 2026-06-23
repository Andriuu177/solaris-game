/* =========================================================================
 *  CAPA DE LÓGICA DE JUEGO  ·  LevelManager.js
 *  Gestor de los 4 episodios. Inicializa cada nivel y decide qué enemigos
 *  aparecen (spawn) según el episodio y el tiempo transcurrido.
 *  Responsable sugerido: Geovanny Calle (Desarrollo de niveles)
 *  Apoyo de diseño de oleadas: Merchan Danny (Diseño de niveles)
 * ========================================================================= */

import { Enemy } from "../domain/Enemy.js";
import { CANVAS } from "../data/Config.js";
import { resetCombatState } from "../data/GameState.js";
import { saveProgress } from "../data/Storage.js";

const SPAWN_COOLDOWN = 1400; // ms entre apariciones

export class LevelManager {
  /** @param {Renderer} renderer  necesario para reiniciar el fondo del nivel */
  constructor(renderer) {
    this.renderer = renderer;
  }

  /** Prepara y arranca un episodio. */
  startLevel(state, lvl) {
    state.currentLevel = lvl;
    state.levelStartTime = Date.now();
    state.enemies = [];
    state.playerBullets = [];
    state.enemyBullets = [];
    this.renderer.initBackground(state);

    if (lvl === 1) {
      resetCombatState(state);
      state.player.resetPosition();
    } else {
      state.player.autoAscend = false;
      state.player.y = CANVAS.H - 60;
    }

    saveProgress(lvl);
    state.gameRunning = true;
  }

  /** Genera enemigos según el episodio. */
  spawn(state) {
    const elapsed = Date.now() - state.levelStartTime;
    if (Date.now() - state.lastSpawnTime <= SPAWN_COOLDOWN) return;

    const lvl = state.currentLevel;
    if (lvl === 1) {
      state.enemies.push(new Enemy("Delta"));
    } else if (lvl === 2) {
      // NOTA: el GDD sugiere Gamma+Delta para el Ep.2; aquí se conserva
      // el balance probado del borrador (Beta/Gamma). Ajustar si se desea.
      const type = Math.random() > 0.6 ? "Beta" : "Gamma";
      state.enemies.push(new Enemy(type));
    } else if (lvl === 3) {
      const r = Math.random();
      const type = r < 0.33 ? "Delta" : (r < 0.66 ? "Gamma" : "Beta");
      state.enemies.push(new Enemy(type));
    } else if (lvl === 4) {
      if (elapsed < 15000) {
        const r = Math.random();
        const type = r < 0.33 ? "Delta" : (r < 0.66 ? "Gamma" : "Beta");
        state.enemies.push(new Enemy(type));
      } else if (!state.enemies.find((e) => e.type === "Sirius")) {
        state.enemies.push(new Enemy("Sirius"));
      }
    }
    state.lastSpawnTime = Date.now();
  }
}
