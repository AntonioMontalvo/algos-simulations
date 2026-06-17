// ─── Step 4: Speed + Array Size Controls ──────────────────────────────────────
// Two sliders let you control the simulation in real time:
//   Speed slider  → sets how many frames per second p5 runs (20–100)
//   Size slider   → sets how many bars to sort (2–100)
//
// When the size slider changes, initialize() rebuilds the array and resets
// all sort state so the animation starts fresh.

import "./style.css";
import p5 from "p5";

new p5((p: p5) => {
  // The array is now let so initialize() can replace it when the size changes.
  let nums: number[] = [];

  // Sort state — all managed by initialize() so they reset cleanly on size change.
  let i = 0;
  let j = 0;
  let swapped = false;
  let sorted = false;

  // Sliders — created in setup(), read every frame in draw().
  let speedSlider: p5.Element;
  let sizeSlider: p5.Element;

  // Builds a fresh array of 'size' values, shuffles it, resets sort counters.
  // Called once on load and again whenever the size slider changes.
  function initialize(size: number) {
    nums = Array.from({ length: size }, (_, k) => k + 1);

    // Fisher-Yates shuffle
    for (let k = nums.length - 1; k > 0; k--) {
      const r = Math.floor(Math.random() * (k + 1));
      const temp = nums[k];
      nums[k] = nums[r];
      nums[r] = temp;
    }

    // Reset all sort state
    i = 0;
    j = 0;
    swapped = false;
    sorted = false;
  }

  p.setup = () => {
    p.createCanvas(p.windowWidth, p.windowHeight);
    p.background(18, 18, 24);

    // Speed slider: 20–100 fps, default 60
    speedSlider = p.createSlider(20, 100, 60, 1);
    speedSlider.position(20, 20);

    // Size slider: 2–100 bars, default 40
    sizeSlider = p.createSlider(2, 100, 40, 1);
    sizeSlider.position(20, 60);

    // Build and shuffle the initial array
    initialize(40);
  };

  p.draw = () => {
    p.background(18, 18, 24);

    // Apply the speed slider every frame
    p.frameRate(speedSlider.value() as number);

    // If the size slider moved, restart with the new size
    if ((sizeSlider.value() as number) !== nums.length) {
      initialize(sizeSlider.value() as number);
    }

    // ── One bubble sort step ──────────────────────────────────────────────────
    if (!sorted) {
      // Your A and B — the two bars currently being compared
      let A = nums[j];
      let B = nums[j + 1];

      if (A > B) {
        // Swap — exactly your solution
        nums[j] = B;
        nums[j + 1] = A;

        // A swap happened! Flip the flag.
        swapped = true;
      }

      // Advance j to the next pair
      j++;

      // If j has reached the end of this pass, check the swapped flag
      if (j >= nums.length - 1 - i) {
        // If the flag is still false, the array is perfectly sorted — your early exit!
        if (swapped === false) {
          sorted = true;
        }

        // Start a new pass: reset j and swapped, advance i
        j = 0;
        swapped = false;
        i++;
      }

      // If i has reached the end, the sort is done
      if (i >= nums.length - 1) {
        sorted = true;
      }
    }

    // ── Draw all bars ─────────────────────────────────────────────────────────
    const barWidth = p.width / nums.length;
    p.noStroke();

    for (let k = 0; k < nums.length; k++) {
      const barHeight = (nums[k] / nums.length) * p.height * 0.9;
      const x = k * barWidth;
      const y = p.height - barHeight;

      // Highlight the two bars currently being compared in orange.
      // All other bars stay blue.
      if (!sorted && (k === j || k === j + 1)) {
        p.fill(255, 160, 50); // orange — "these two are being compared right now"
      } else {
        p.fill(99, 131, 192); // blue — resting state
      }

      p.rect(x, y, barWidth - 2, barHeight);
    }
  };

  p.windowResized = () => {
    p.resizeCanvas(p.windowWidth, p.windowHeight);
  };
});
