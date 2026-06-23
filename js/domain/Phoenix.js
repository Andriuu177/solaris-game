/* =========================================================================
 *  CAPA DE DOMINIO  ·  Phoenix.js
 *  Entidad del jugador: el prototipo "Phoenix" pilotado por Kael.
 *  Gestiona su posición, su movimiento y delega el disparo y las
 *  habilidades en el WeaponSystem (separación de responsabilidades).
 *  Responsable sugerido: Geovanny Calle (Desarrollo de niveles / dominio)
 * ========================================================================= */

import { CANVAS } from "../data/Config.js";
import { SPRITES, drawSprite } from "../data/Assets.js";

export class Phoenix {
  constructor() {
    this.w = 36;
    this.h = 30;
    this.speed = 7;
    this.cooldown = 0;
    this.autoAscend = false;   // al terminar un nivel, asciende solo
    this.x = CANVAS.W / 2;
    this.y = CANVAS.H - 60;
  }

  resetPosition() {
    this.x = CANVAS.W / 2;
    this.y = CANVAS.H - 60;
    this.autoAscend = false;
  }

  /**
   * @param {object} state  estado global
   * @param {WeaponSystem} weapon  sistema de armas/habilidades
   */
  update(state, weapon) {
    if (this.autoAscend) { this.y -= 8; return; }

    const keys = state.keys;
    if (keys["ArrowLeft"]  && this.x > 20)             this.x -= this.speed;
    if (keys["ArrowRight"] && this.x < CANVAS.W - 20)  this.x += this.speed;
    if (keys["ArrowUp"]    && this.y > 20)             this.y -= this.speed;
    if (keys["ArrowDown"]  && this.y < CANVAS.H - 40)  this.y += this.speed;

    if (this.cooldown > 0) this.cooldown--;
    if (keys["Space"] && this.cooldown <= 0) {
      weapon.fire(state);
      this.cooldown = 12;
    }

    weapon.tryAbilities(state);
  }

  draw(ctx, state) {
    const glow = state.doubleDamageActive ? "#ffaa00" : null;
    const ok = drawSprite(ctx, SPRITES.phoenix, this.x, this.y + 8, 52, glow);
    if (!ok) { // respaldo mientras la imagen carga
      ctx.save();
      ctx.shadowBlur = 15; ctx.shadowColor = "cyan"; ctx.fillStyle = "cyan";
      ctx.beginPath();
      ctx.moveTo(this.x, this.y);
      ctx.lineTo(this.x - 18, this.y + 25);
      ctx.lineTo(this.x + 18, this.y + 25);
      ctx.closePath(); ctx.fill();
      ctx.restore();
    }
    if (state.shieldActive) {
      ctx.strokeStyle = "#00ffff";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(this.x, this.y + 12, 38, 0, Math.PI * 2);
      ctx.stroke();
    }
  }
}
