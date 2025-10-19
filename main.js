// -------------------------------
let DESSIN = 264;
// -------------------------------

let cols;
let rows;
let cellSize;
let animationProgress = 0;
let animationSpeed = 0.03;

function setup() {
  createCanvas(600, 600);

  colorMode(HSB);

  cellSize = width / 40; // The divisor represents the number of cells per row/column

  cols = width / cellSize;
  rows = height / cellSize;
}

function draw() {
  background(220, 50, 30);

  for (let i = 0; i < cols; i++) {
    for (let j = 0; j < rows; j++) {
      let xx = map(i, 0, cols - 1, - 1, 1)
      let yy = map(j, 0, rows - 1, - 1, 1)
      let F = computeF(xx, yy, animationProgress); // F is a number between -1 and 1

      let x = (i * cellSize) + (cellSize / 2);
      let y = (j * cellSize) + (cellSize / 2);
      let radius = F * cellSize / 3;

      let hue = map(F, 0, 1, 120, 220);
      let saturation = 80;
      let brightness = 100;

      fill(hue, saturation, brightness);
      noStroke();
      ellipse(x, y, radius * 2);
    }
  }

  animationProgress += animationSpeed;
}

function computeF(xx, yy, animationProgress) {
  let F;

  if (DESSIN == 251) {
    F = xx * yy;
  }
  else if (DESSIN == 264) {
    let tileNum = 0 + animationProgress; // changes the pattern
    let Z = tileNum * xx * yy;
    // F = Z - floor(Z);
    F = Z % 1;
  }

  return F;
}
