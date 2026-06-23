/* =========================================================================
 *  CAPA DE PRESENTACIÓN  ·  MenuUI.js
 *  Menú de inicio, narrativa, instrucciones, puntajes, pausa y la pantalla
 *  de victoria con ingreso de nombre y tabla de puntajes.
 *  "Modo Creador": activa/desactiva el desbloqueo de niveles con el código.
 *  Responsable sugerido: Pazmiño Alejandro (Trama y portada / interfaz)
 * ========================================================================= */

import { ADMIN_CODE } from "../data/Config.js";
import { state } from "../data/GameState.js";
import { loadLeaderboard, saveScore, loadHighScore } from "../data/Storage.js";

const STORY_1 = 'El planeta Aethelgard vive gracias al Aura-7, una energía líquida cian que sostiene la vida y la tecnología. Pero la paz se rompe cuando el exiliado Dr. Sirius Black regresa con su ejército de máquinas: los temibles "Hijos de Hierro".';
const STORY_2 = "En medio del caos surge Kael, un joven cadete mapache. Con el prototipo Phoenix, deberá enfrentar la invasión y cumplir su sueño de salvar Aethelgard.";
const STORY_3 = 'Habilidades del Phoenix (Carga Aura-7):<br><div class="skill-card"><b>Mayor impacto [Q]</b><br><small>250 pts: Daño x2 (5s)</small></div><div class="skill-card"><b>Escudo [E]</b><br><small>500 pts: 3 impactos</small></div>';

export class MenuUI {
  constructor(cb) { this.cb = cb; this.savedThisRun = false; }
  $(id) { return document.getElementById(id); }
  show(id) { this.$(id).style.display = "flex"; }
  hide(id) { this.$(id).style.display = "none"; }

  bind() {
    this.$("playBtn").onclick    = () => { this.hide("mainMenu"); this.startStory(); };
    this.$("instrBtn").onclick   = () => { this.hide("mainMenu"); this.show("instructionsOverlay"); };
    this.$("scoresBtn").onclick  = () => { this.hide("mainMenu"); this.renderBoard("scoresList", loadLeaderboard()); this.show("scoresOverlay"); };
    this.$("creatorBtn").onclick = () => this.toggleCreator();
    this.$("instrBackBtn").onclick  = () => { this.hide("instructionsOverlay"); this.show("mainMenu"); };
    this.$("scoresBackBtn").onclick = () => { this.hide("scoresOverlay"); this.show("mainMenu"); };

    this.$("nextBtn").onclick = () => this._advanceStory();

    this.$("levelSelect").querySelectorAll(".btn").forEach(btn => {
      btn.onclick = () => {
        if (!state.creatorMode) return;
        const lvl = parseInt(btn.id.match(/\d+/)[0]);
        this.hide("mainMenu");
        this.cb.onStartLevel(lvl);
      };
    });

    this.$("pauseBtn").onclick     = () => this.cb.onTogglePause();
    this.$("menuBtn").onclick      = () => this.cb.onReturnMenu();
    this.$("resumeBtn").onclick    = () => this.cb.onTogglePause();
    this.$("pauseMenuBtn").onclick = () => this.cb.onReturnMenu();

    this.$("saveScoreBtn").onclick   = () => this._saveScore();
    this.$("playAgainBtn").onclick   = () => { this.hide("victoryOverlay"); this.cb.onPlayAgain(); };
    this.$("victoryMenuBtn").onclick = () => { this.hide("victoryOverlay"); this.cb.onReturnMenu(); };
  }

  openMainMenu(statusMsg) {
    ["instructionsOverlay", "scoresOverlay", "narrativeOverlay", "pauseOverlay", "victoryOverlay"].forEach(id => this.hide(id));
    this.hide("topbar");
    this.$("menuStatus").innerText = statusMsg || "";
    this.refreshCreator();
    const hs = loadHighScore();
    this.$("highScore").innerText = hs > 0 ? "Mejor puntaje: " + hs : "";
    this.show("mainMenu");
  }

  toggleCreator() {
    if (state.creatorMode) {
      state.creatorMode = false;
      this._adminMsg("Modo creador DESACTIVADO", "#ff7777");
    } else if (this.$("adminCode").value === ADMIN_CODE) {
      state.creatorMode = true;
      this._adminMsg("Modo creador ACTIVO - niveles desbloqueados", "#36f59a");
    } else {
      this._adminMsg("Código incorrecto (es 1234)", "#ff7777");
    }
    this.refreshCreator();
  }
  refreshCreator() {
    this.$("creatorBtn").innerText = state.creatorMode ? "DESACTIVAR" : "MODO CREADOR";
    this.$("levelSelect").style.display = state.creatorMode ? "flex" : "none";
  }
  _adminMsg(t, c) { const e = this.$("adminMsg"); e.innerText = t; e.style.color = c; }

  startStory() {
    state.storyStage = 1;
    this.$("storyBox").innerHTML = STORY_1;
    this.$("nextBtn").innerText = "SIGUIENTE";
    this.show("narrativeOverlay");
  }
  _advanceStory() {
    if (state.storyStage === 1) { this.$("storyBox").innerHTML = STORY_2; state.storyStage = 2; }
    else if (state.storyStage === 2) { this.$("storyBox").innerHTML = STORY_3; this.$("nextBtn").innerText = "INICIAR MISIÓN"; state.storyStage = 3; }
    else { this.hide("narrativeOverlay"); this.cb.onStartGame(); }
  }

  showPause(on) { this.$("pauseOverlay").style.display = on ? "flex" : "none"; }
  showTopbar()  { this.$("topbar").style.display = "flex"; }

  showVictory() {
    this.savedThisRun = false;
    this.$("victoryScore").innerText = state.score;
    this.$("nameInput").value = "";
    this.$("nameEntry").style.display = "block";
    this.$("victoryBoard").style.display = "none";
    this.hide("topbar");
    this.show("victoryOverlay");
  }
  _saveScore() {
    if (this.savedThisRun) return;
    let name = (this.$("nameInput").value || "").trim();
    if (!name) name = "ANÓNIMO";
    name = name.substring(0, 12).toUpperCase();
    const board = saveScore(name, state.score);
    this.savedThisRun = true;
    this.renderBoard("victoryBoardList", board, name, state.score);
    this.$("nameEntry").style.display = "none";
    this.$("victoryBoard").style.display = "block";
  }

  renderBoard(listId, board, hlName, hlScore) {
    const el = this.$(listId);
    if (!board || !board.length) { el.innerHTML = '<p class="muted">Aún no hay puntajes registrados.</p>'; return; }
    let rows = "", done = false;
    board.forEach((e, i) => {
      const hl = (!done && e.name === hlName && e.score === hlScore) ? ' class="hl"' : "";
      if (hl) done = true;
      rows += "<tr" + hl + "><td>" + (i + 1) + "</td><td>" + e.name + "</td><td>" + e.score + "</td></tr>";
    });
    el.innerHTML = '<table class="board"><thead><tr><th>#</th><th>Piloto</th><th>Puntos</th></tr></thead><tbody>' + rows + '</tbody></table>';
  }
}
