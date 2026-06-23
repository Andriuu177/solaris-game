/* =========================================================================
 *  CAPA DE DATOS  ·  Assets.js
 *  Carga el concept art del equipo (naves e ilustraciones de fondo) y lo
 *  expone como recursos para las capas de dominio y presentación.
 *  Los archivos viven en /assets. Recordatorio: la versión modular debe
 *  servirse por HTTP (servidor local), no abrirse con file://.
 *  Responsable sugerido: Merchan Danny (Diseño de niveles / datos)
 * ========================================================================= */

export const SPRITES = {};

function _img(src) { const i = new Image(); i.src = src; return i; }

// Naves (PNG con fondo transparente)
["phoenix", "delta", "gamma", "beta", "sirius"].forEach(n => {
  SPRITES[n] = _img(`assets/${n}.png`);
});

// Fondos por episodio (JPG a 800x600)
["bg1", "bg2", "bg3", "bg4"].forEach(n => {
  SPRITES[n] = _img(`assets/${n}.jpg`);
});

/**
 * Dibuja una imagen centrada en (x, y) con una altura dada, con halo opcional.
 * Devuelve false si la imagen aún no ha cargado (para usar un respaldo).
 */
export function drawSprite(ctx, img, x, y, h, glow) {
  if (!img || !img.complete || !img.naturalWidth) return false;
  const w = img.naturalWidth * h / img.naturalHeight;
  if (glow) { ctx.save(); ctx.shadowBlur = 16; ctx.shadowColor = glow; }
  ctx.drawImage(img, x - w / 2, y - h / 2, w, h);
  if (glow) ctx.restore();
  return true;
}
