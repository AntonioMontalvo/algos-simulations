// ─── Hello p5.js ──────────────────────────────────────────────────────────────
// This is our starting point. p5.js gives us two functions:
//
//   setup() — runs ONCE when the page loads. Create the canvas here.
//   draw()  — runs ~60 times per second forever. This is the simulation loop.
//
// Everything we build will live inside these two functions.

import './style.css';
import p5 from 'p5';

new p5((p: p5) => {

  // x position of the moving bar — we'll update this every frame
  let x = 0;

  p.setup = () => {
    // Create a canvas that fills the window and attach it to the page
    p.createCanvas(p.windowWidth, p.windowHeight);
    p.background(18, 18, 24);
  };

  p.draw = () => {
    // Clear the screen each frame (comment this out to see what happens!)
    p.background(18, 18, 24);

    // Draw a bar
    p.fill(99, 131, 192);
    p.noStroke();
    p.rect(x, p.height / 2 - 40, 20, 80);

    // Move it right — this is the simplest possible "simulation step"
    x = x + 2;

    // Wrap around when it goes off screen
    if (x > p.width) x = 0;
  };

  p.windowResized = () => {
    p.resizeCanvas(p.windowWidth, p.windowHeight);
  };

});
