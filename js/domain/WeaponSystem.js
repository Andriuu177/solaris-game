/* =========================================================================
 *  CAPA DE DOMINIO  ·  WeaponSystem.js
 *  "Armas y energía Aura-7" + habilidades especiales.
 *  El patrón de disparo evoluciona según el nivel/episodio:
 *    Nivel 1 -> láser simple        Nivel 2 -> doble paralelo
 *    Nivel 3+ -> triple en abanico
 *  Habilidades: [Q] daño x2 (250 Aura)  ·  [E] escudo de 3 impactos (500 Aura)
 *  Responsable sugerido: Geovanny Calle (Desarrollo de niveles / dominio)
 * ========================================================================= */

import { ABILITY } from "../data/Config.js";

export class WeaponSystem {
  /** Dispara el láser del Phoenix según el nivel actual. */
  fire(state) {
    const dmg = state.doubleDamageActive ? 20 : 10;
    const p = state.player;

    if (state.currentLevel === 1) {
      state.playerBullets.push({ x: p.x, y: p.y, vx: 0, vy: -10, color: "white", dmg });
    } else if (state.currentLevel === 2) {
      state.playerBullets.push({ x: p.x - 10, y: p.y, vx: 0, vy: -10, color: "#00ff00", dmg });
      state.playerBullets.push({ x: p.x + 10, y: p.y, vx: 0, vy: -10, color: "#00ff00", dmg });
    } else {
      state.playerBullets.push({ x: p.x, y: p.y, vx:  0, vy: -10, color: "#00ffff", dmg });
      state.playerBullets.push({ x: p.x, y: p.y, vx: -2, vy: -9,  color: "#00ffff", dmg });
      state.playerBullets.push({ x: p.x, y: p.y, vx:  2, vy: -9,  color: "#00ffff", dmg });
    }
  }

  /** Activa las habilidades especiales si hay Aura-7 suficiente. */
  tryAbilities(state) {
    const keys = state.keys;

    // [Q] Daño x2 temporal
    if (keys["KeyQ"] && state.auraPoints >= ABILITY.DOUBLE_DAMAGE.cost && !state.doubleDamageActive) {
      state.doubleDamageActive = true;
      state.auraPoints -= ABILITY.DOUBLE_DAMAGE.cost;
      setTimeout(() => { state.doubleDamageActive = false; }, ABILITY.DOUBLE_DAMAGE.duration);
    }

    // [E] Escudo protector (sistema de defensa)
    if (keys["KeyE"] && state.auraPoints >= ABILITY.SHIELD.cost && !state.shieldActive) {
      state.shieldActive = true;
      state.shieldHits = ABILITY.SHIELD.hits;
      state.auraPoints -= ABILITY.SHIELD.cost;
    }
  }
}
