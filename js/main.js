/* =========================================================================
 *  ORQUESTADOR  ·  main.js  (capa de lógica de juego)
 *  Punto de entrada y único puente entre capas. Instancia cada componente,
 *  inyecta dependencias y controla el flujo: menú, niveles, victoria/derrota.
 *  Responsable sugerido: Paredes Carlos (Líder / integración)
 * ========================================================================= */

import { state, resetCombatState } from "./data/GameState.js";
import { saveHighScore } from "./data/Storage.js";

import { Phoenix } from "./domain/Phoenix.js";
import { WeaponSystem } from "./domain/WeaponSystem.js";
import { ScoreSystem } from "./domain/ScoreSystem.js";
import { CombatSystem } from "./domain/CombatSystem.js";

import { InputManager } from "./logic/InputManager.js";
import { LevelManager } from "./logic/LevelManager.js";
import { GameLoop } from "./logic/GameLoop.js";

import { Renderer } from "./presentation/Renderer.js";
import { HUD } from "./presentation/HUD.js";
import { MenuUI } from "./presentation/MenuUI.js";

const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

state.player = new Phoenix();

const weapon = new WeaponSystem();
const scoreSystem = new ScoreSystem();
const combat = new CombatSystem(scoreSystem);
const renderer = new Renderer();
const hud = new HUD();
const levelManager = new LevelManager(renderer);

function togglePause() {
  if (!state.gameRunning) return;
  state.gamePaused = !state.gamePaused;
  menu.showPause(state.gamePaused);
  if (!state.gamePaused) loop.start();
}

function startLevel(lvl) {
  menu.hide("mainMenu");
  menu.hide("narrativeOverlay");
  menu.showTopbar();
  levelManager.startLevel(state, lvl);
  loop.start();
}

function startGameFromStory() { startLevel(1); }

function onVictory() {
  saveHighScore(state.score);
  menu.showVictory();
}

function returnToMainMenu() {
  state.gameRunning = false;
  state.gamePaused = false;
  state.currentLevel = 1;
  saveHighScore(state.score);
  resetCombatState(state);
  state.player.resetPosition();
  menu.openMainMenu();
}

function onDefeat() {
  state.gameRunning = false;
  state.gamePaused = false;
  state.currentLevel = 1;
  saveHighScore(state.score);
  resetCombatState(state);
  state.player.resetPosition();
  menu.openMainMenu("Fuiste derrotado. ¡Inténtalo de nuevo!");
}

const menu = new MenuUI({
  onStartGame: startGameFromStory,
  onStartLevel: startLevel,
  onTogglePause: togglePause,
  onReturnMenu: returnToMainMenu,
  onPlayAgain: startGameFromStory
});

const input = new InputManager(state, togglePause);

const loop = new GameLoop({
  ctx, state, levelManager, combat, weapon, renderer, hud,
  onVictory, onDefeat
});

menu.bind();
input.attach();
renderer.initBackground(state);
menu.openMainMenu();
