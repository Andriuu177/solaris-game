/* =========================================================================
 *  CAPA DE PRESENTACIÓN  ·  HUD.js
 *  Cabecera de información (Heads-Up Display). Dibuja barras de vida, energía
 *  Aura-7 y avisos de habilidades sobre el lienzo, y actualiza el cronómetro
 *  y el sector en el DOM. Solo lee el estado; nunca lo modifica.
 *  Responsable sugerido: Pazmiño Alejandro (Trama y portada / interfaz)
 * ========================================================================= */

import { SCORE_LIMIT } from "../data/Config.js";

export class HUD {
  /** Actualiza textos del DOM: cronómetro y sector. */
  updateDom(state) {
    const t = Math.max(0, Math.floor(state.remainingTime / 1000));
    const timer = document.getElementById("timerDisplay");

    if (state.currentLevel < 4) {
      timer.innerText = `Tiempo: ${Math.floor(t / 60)}:${(t % 60).toString().padStart(2, "0")}`;
    } else {
      const elapsed = Date.now() - state.levelStartTime;
      timer.innerText = elapsed < 15000 ? "SIRIUS SE ACERCA..." : "DUELO FINAL";
    }
    document.getElementById("levelDisplay").innerText = `Sector: ${state.currentLevel}`;
  }

  /** Dibuja barras y avisos sobre el lienzo. */
  drawCanvas(ctx, state) {
    // Barra de vida del Phoenix
    ctx.fillStyle = "white";
    ctx.font = "bold 14px Courier";
    ctx.fillText("PHOENIX", 20, 20);
    ctx.fillStyle = "rgba(255, 255, 255, 0.2)";
    ctx.fillRect(20, 25, 200, 15);
    ctx.fillStyle = "cyan";
    ctx.fillRect(20, 25, state.playerLife * 2, 15);

    // Barra de Sirius (solo en el duelo final)
    if (state.currentLevel === 4 && Date.now() - state.levelStartTime > 15000) {
      ctx.fillStyle = "#ff00ff";
      ctx.font = "bold 16px Courier";
      ctx.fillText("SIRIUS BLACK", 550, 20);
      ctx.fillStyle = "rgba(255, 0, 255, 0.2)";
      ctx.fillRect(550, 25, 230, 20);
      ctx.fillStyle = "#ff00ff";
      ctx.fillRect(550, 25, (state.siriusLife / 500) * 230, 20);
    }

    // Barra de Aura-7
    ctx.fillStyle = "#00ffff";
    ctx.fillText(`AURA-7: ${state.auraPoints}`, 350, 570);
    ctx.fillStyle = "#111";
    ctx.fillRect(300, 580, 200, 12);
    ctx.fillStyle = "cyan";
    ctx.fillRect(300, 580, (state.auraPoints / SCORE_LIMIT) * 200, 12);

    // Avisos de habilidades
    if (state.auraPoints >= 250 && !state.doubleDamageActive) {
      ctx.fillStyle = "cyan";
      ctx.fillText("PULSA [Q] DAÑO x2", 335, 555);
    }
    if (state.doubleDamageActive) {
      ctx.fillStyle = "#ffaa00";
      ctx.fillText("¡DAÑO AUMENTADO!", 335, 555);
    }
    if (state.auraPoints >= 500 && !state.shieldActive) {
      ctx.fillStyle = "cyan";
      ctx.fillText("PULSA [E] ESCUDO", 340, 540);
    }

    // Aviso de avance de episodio (deja claro que AVANZA, no que reinicia)
    if (state.currentLevel < 4 && state.remainingTime <= 5000 && state.gameRunning) {
      ctx.save();
      ctx.textAlign = "center";
      ctx.fillStyle = "#00ff88";
      ctx.font = "bold 30px Courier";
      ctx.fillText("SECTOR DESPEJADO", 400, 280);
      ctx.fillStyle = "#ffffff";
      ctx.font = "bold 18px Courier";
      ctx.fillText("Avanzando al Episodio " + (state.currentLevel + 1), 400, 312);
      ctx.restore();
    }
  }
}
