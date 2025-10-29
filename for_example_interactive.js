function setup() {
  createCanvas(400, 200);
}

function draw() {
  background(220);

  // Number of dots depends on mouse position
  let numDots = int(map(mouseX, 0, width, 1, 20));

  fill("blue");

  // Draw dots using a for loop
  for (let i = 0; i < numDots; i++) {
    let x = 20 * i + 10;  // space dots evenly
    circle(x, height / 2, 15);
  }
}
