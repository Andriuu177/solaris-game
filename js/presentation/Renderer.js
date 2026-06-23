/* =========================================================================
 *  CAPA DE PRESENTACIÓN  ·  Renderer.js
 *  Renderizado de los fondos temáticos de cada episodio y las estrellas.
 *  No conoce las reglas del juego: solo "pinta" según el nivel actual.
 *    Ep.1 Cielo en Llamas   -> degradado fuego
 *    Ep.2 El Valle del Aura  -> azul tecnológico con caminos en perspectiva
 *    Ep.3 La Base de Chatarra-> neblina turbia café/gris con rocas
 *    Ep.4 El Núcleo          -> oscuridad con anillo cian iluminado
 *  Responsable sugerido: Merchan Danny (Diseño de niveles / estética)
 * ========================================================================= */

import { CANVAS } from "../data/Config.js";
import { SPRITES } from "../data/Assets.js";

export class Renderer {
  /** Inicializa estrellas y objetos de parallax para el nivel. */
  initBackground(state) {
    state.stars = [];
    state.bgObjects = [];
    for (let i = 0; i < 100; i++) {
      state.stars.push({
        x: Math.random() * CANVAS.W,
        y: Math.random() * CANVAS.H,
        s: Math.random() * 2 + 1
      });
    }
    for (let i = 0; i < 8; i++) {
      state.bgObjects.push({
        x: Math.random() * CANVAS.W,
        y: Math.random() * CANVAS.H,
        size: Math.random() * 30 + 10,
        speed: Math.random() * 0.5 + 0.2,
        color: "rgba(255,255,255,0.1)"
      });
    }
  }

  drawBackground(ctx, state) {
    const lvl = state.currentLevel;
    const bg = SPRITES["bg" + lvl];
    if (bg && bg.complete && bg.naturalWidth) {
      ctx.drawImage(bg, 0, 0, CANVAS.W, CANVAS.H); // ilustración del episodio
    } else {
      // Respaldo procedural mientras carga la imagen
      if (lvl === 1) this._fireSky(ctx, state);
      else if (lvl === 2) this._auraValley(ctx, state);
      else if (lvl === 3) this._junkSpace(ctx, state);
      else if (lvl === 4) this._exiledCore(ctx);
    }

    // Estrellas en movimiento por encima (sensación de avance)
    ctx.fillStyle = "rgba(255,255,255,0.7)";
    state.stars.forEach((s) => {
      s.y += s.s;
      if (s.y > CANVAS.H) s.y = 0;
      ctx.fillRect(s.x, s.y, s.s, s.s);
    });
  }

  // --- Episodio 1: Galaxia de fuego ---
  _fireSky(ctx, state) {
    const grad = ctx.createLinearGradient(0, 0, 0, CANVAS.H);
    grad.addColorStop(0, "#ff4500");
    grad.addColorStop(0.5, "#ff8c00");
    grad.addColorStop(1, "#300000");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, CANVAS.W, CANVAS.H);

    state.bgObjects.forEach((o) => {
      o.y += o.speed;
      if (o.y > CANVAS.H) o.y = -50;
      ctx.fillStyle = "rgba(255, 100, 0, 0.2)";
      ctx.beginPath();
      ctx.arc(o.x, o.y, o.size, 0, Math.PI * 2);
      ctx.fill();
    });
  }

  // --- Episodio 2: Valle del Aura (azul tecnológico) ---
  _auraValley(ctx, state) {
    ctx.fillStyle = "#000022";
    ctx.fillRect(0, 0, CANVAS.W, CANVAS.H);

    ctx.strokeStyle = "rgba(0, 255, 255, 0.2)";
    ctx.lineWidth = 2;
    for (let i = 0; i < 5; i++) {
      ctx.beginPath();
      ctx.moveTo(400 - i * 100, 0);
      ctx.lineTo(400 - i * 300, CANVAS.H);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(400 + i * 100, 0);
      ctx.lineTo(400 + i * 300, CANVAS.H);
      ctx.stroke();
    }

    state.bgObjects.forEach((o) => {
      o.y += o.speed;
      if (o.y > CANVAS.H) o.y = -50;
      ctx.fillStyle = "rgba(0, 100, 255, 0.3)";
      ctx.beginPath();
      ctx.arc(o.x, o.y, o.size, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "rgba(255, 255, 255, 0.1)";
      ctx.fillRect(o.x + 20, o.y - 10, 5, 5);
    });
  }

  // --- Episodio 3: Espacio turbio (chatarra) ---
  _junkSpace(ctx, state) {
    ctx.fillStyle = "#1a1a1a";
    ctx.fillRect(0, 0, CANVAS.W, CANVAS.H);

    const grad = ctx.createRadialGradient(400, 300, 100, 400, 300, 500);
    grad.addColorStop(0, "rgba(80, 50, 20, 0.4)");
    grad.addColorStop(1, "rgba(0, 0, 0, 0.8)");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, CANVAS.W, CANVAS.H);

    state.bgObjects.forEach((o) => {
      o.y += o.speed * 2;
      if (o.y > CANVAS.H) o.y = -50;
      ctx.fillStyle = "#444";
      ctx.beginPath();
      ctx.moveTo(o.x, o.y);
      ctx.lineTo(o.x + o.size, o.y + o.size / 2);
      ctx.lineTo(o.x + o.size / 2, o.y + o.size);
      ctx.closePath();
      ctx.fill();
    });
  }

  // --- Episodio 4: Núcleo del Exiliado (anillo iluminado) ---
  _exiledCore(ctx) {
    ctx.fillStyle = "#000005";
    ctx.fillRect(0, 0, CANVAS.W, CANVAS.H);

    ctx.strokeStyle = "rgba(0, 255, 255, 0.15)";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.ellipse(400, 300, 350, 150, Date.now() / 5000, 0, Math.PI * 2);
    ctx.stroke();

    for (let i = 0; i < 12; i++) {
      const angle = (i * Math.PI) / 6 + Date.now() / 2000;
      const px = 400 + Math.cos(angle) * 350;
      const py = 300 + Math.sin(angle) * 150;
      ctx.fillStyle = "cyan";
      ctx.shadowBlur = 10;
      ctx.shadowColor = "cyan";
      ctx.beginPath();
      ctx.arc(px, py, 3, 0, Math.PI * 2);
      ctx.fill();
      ctx.shadowBlur = 0;
    }
  }
}
