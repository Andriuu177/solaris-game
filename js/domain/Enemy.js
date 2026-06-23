/* =========================================================================
 *  CAPA DE DOMINIO  ·  Enemy.js
 *  Entidad enemiga e Inteligencia Artificial básica de las naves de Sirius.
 *  Rangos: Delta (carnada), Gamma (enjambre), Beta (comandante) y Sirius
 *  (jefe final con movimiento libre). La IA recalcula la dirección de
 *  disparo hacia el jugador con trigonometría (atan2).
 *  Responsable sugerido: Geovanny Calle (Desarrollo de niveles / dominio)
 * ========================================================================= */

import { CANVAS, ENEMY_CONFIG } from "../data/Config.js";
import { SPRITES, drawSprite } from "../data/Assets.js";

export class Enemy {
  constructor(type) {
    this.type = type;
    this.x = Math.random() * (CANVAS.W - 60) + 30;
    this.y = -50;
    this.config = ENEMY_CONFIG[type];
    this.hp = this.config.hp;
    this.vx = (type === "Sirius") ? this.config.spd : 0;
  }

  update(state) {
    const player = state.player;

    // ---- IA de locomoción ----
    if (this.type === "Sirius") {
      // El jefe se mueve lateralmente, ondula y rebota en los bordes.
      this.x += this.vx;
      this.y += Math.sin(Date.now() / 800) * 2;
      if (this.x < 100 || this.x > CANVAS.W - 100) this.vx *= -1;
      if (this.y < 80) this.y += 0.5;
    } else {
      this.y += this.config.spd;
    }

    // ---- IA de ataque: apunta al jugador ----
    if (this.y > 0 && this.y < CANVAS.H) {
      const shootProb = this.type === "Sirius" ? 0.05 : 0.015;
      if (Math.random() < shootProb) {
        const angle = Math.atan2(player.y - this.y, player.x - this.x);
        state.enemyBullets.push({
          x: this.x,
          y: this.y,
          vx: Math.cos(angle) * 5,
          vy: Math.sin(angle) * 5,
          color: this.config.c
        });
      }
    }
  }

  draw(ctx) {
    const img = SPRITES[this.type.toLowerCase()];
    const h = this.type === "Sirius" ? 110 : 48;
    const glow = this.type === "Sirius" ? "#ff00ff" : null;
    const ok = drawSprite(ctx, img, this.x, this.y, h, glow);
    if (!ok) { // respaldo mientras la imagen carga
      ctx.save();
      ctx.shadowBlur = 10; ctx.shadowColor = this.config.c;
      ctx.fillStyle = this.config.c; ctx.strokeStyle = "white"; ctx.lineWidth = 1;
      const s = this.type === "Sirius" ? 40 : 22;
      ctx.beginPath();
      ctx.moveTo(this.x, this.y + s);
      ctx.lineTo(this.x - s, this.y - s);
      ctx.lineTo(this.x + s, this.y - s);
      ctx.closePath();
      ctx.fill(); ctx.stroke();
      ctx.restore();
    }
  }
}
