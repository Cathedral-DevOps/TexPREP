//credit to The Coding Train on youtube, I learned this from him. https://www.youtube.com/@TheCodingTrain
//variables
let trail = [];
let angle;
let bob;
let len;
let origin;
let angleV = 0;
let angleA = 0;
let gravity = 0.01;
let slider;

function setup() {
  createCanvas(800, 800);
  origin = createVector(300, 0);
  angle = PI / 4;
  bob = createVector();
  slider = createSlider(0, 900);
  slider.position(10, 10);
  slider.size(220);
}

function draw() {
  background(0);

  pendulum();
  fill(155,255,255)
  textSize(20)
  textAlign(CENTER,CENTER)
  textStyle(ITALIC)
  text("Pendulum Length", 101, 54)
  console.log(mouseX, mouseY)
}

function pendulum() {
  trail.push({ x: bob.x, y: bob.y });
  if (trail.length > 30) {
    trail.shift();
  }
  for (let i = 0; i < trail.length; i++) {
    let dotSize = map(i, 0, trail.length, 2, 30);
    let alphaValue = map(i, 0, trail.length, 0, 255);
    fill(255, 255, 255, alphaValue);
    noStroke();
    ellipse(trail[i].x, trail[i].y, dotSize, dotSize);
  }

  len = slider.value();

  let force = gravity * sin(angle);
  angleA = -1 * force;
  angleV += angleA;
  angle += angleV;

  bob.x = len * sin(angle) + origin.x;
  bob.y = len * cos(angle) + origin.y;

  stroke(255);
  strokeWeight(8);
  fill(127);
  line(origin.x, origin.y, bob.x, bob.y);
  circle(bob.x, bob.y, 64);
}

