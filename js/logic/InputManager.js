/* =========================================================================
 *  CAPA DE LÓGICA DE JUEGO  ·  InputManager.js
 *  Gestor de entrada: captura el teclado y lo vuelca en state.keys, que el
 *  resto del juego consulta. La tecla [P] dispara la pausa.
 *  Responsable sugerido: Paredes Carlos (Líder / integración)
 * ========================================================================= */

const PREVENT = ["Space", "ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"];

export class InputManager {
  /**
   * @param {object} state
   * @param {Function} onPause  callback para alternar pausa (tecla P)
   */
  constructor(state, onPause) {
    this.state = state;
    this.onPause = onPause;

    this._onKeyDown = (e) => {
      if (PREVENT.includes(e.code)) e.preventDefault();
      this.state.keys[e.code] = true;
      if (e.code === "KeyP") this.onPause();
    };
    this._onKeyUp = (e) => {
      this.state.keys[e.code] = false;
    };
  }

  attach() {
    window.addEventListener("keydown", this._onKeyDown);
    window.addEventListener("keyup", this._onKeyUp);
  }
}
