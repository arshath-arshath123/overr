"use strict";

const CONFIG = {
  width: 960,
  height: 540,
  backgroundColor: "#14161d",
  maxDeltaTime: 0.1,
};

const state = {
  canvas: null,
  ctx: null,
  lastTime: 0,
  elapsedTime: 0,
  isRunning: false,
};

/**
 * Initialize the canvas, context, and start the game loop.
 */
function init() {
  const canvas = document.getElementById("gameCanvas");
  if (!canvas) {
    throw new Error("Could not find #gameCanvas element.");
  }

  const ctx = canvas.getContext("2d");
  if (!ctx) {
    throw new Error("Could not initialize 2D rendering context.");
  }

  canvas.width = CONFIG.width;
  canvas.height = CONFIG.height;

  state.canvas = canvas;
  state.ctx = ctx;
  state.isRunning = true;
  state.lastTime = performance.now();

  requestAnimationFrame(gameLoop);
}

/**
 * Update game state.
 * @param {number} dt - Delta time in seconds since the last frame.
 */
function update(dt) {
  state.elapsedTime += dt;
}

/**
 * Render the current frame to the 2D canvas.
 * @param {CanvasRenderingContext2D} ctx
 */
function render(ctx) {
  ctx.fillStyle = CONFIG.backgroundColor;
  ctx.fillRect(0, 0, CONFIG.width, CONFIG.height);

  // Placeholder title & status to verify canvas and loop initialization
  ctx.fillStyle = "#e6e8f0";
  ctx.font = "600 32px system-ui, -apple-system, sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText("ROOM 13", CONFIG.width / 2, CONFIG.height / 2 - 16);

  ctx.fillStyle = "#8a91a6";
  ctx.font = "14px system-ui, -apple-system, sans-serif";
  ctx.fillText(
    `Canvas ${CONFIG.width}x${CONFIG.height} • Loop running (${state.elapsedTime.toFixed(1)}s)`,
    CONFIG.width / 2,
    CONFIG.height / 2 + 20
  );
}

/**
 * Main animation loop driven by requestAnimationFrame.
 * @param {number} timestamp
 */
function gameLoop(timestamp) {
  if (!state.isRunning) return;

  const rawDt = (timestamp - state.lastTime) / 1000;
  const dt = Math.min(rawDt, CONFIG.maxDeltaTime);
  state.lastTime = timestamp;

  update(dt);
  render(state.ctx);

  requestAnimationFrame(gameLoop);
}

window.addEventListener("DOMContentLoaded", init);
