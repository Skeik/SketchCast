// Create Pixi Application
const app = new PIXI.Application({
  width: 500,
  height: 500,
  backgroundColor: 0x222222
});
document.getElementById("game").appendChild(app.view);

// Ball
const ball = new PIXI.Graphics();
ball.beginFill(0xff0000);
ball.drawCircle(0, 0, 20);
ball.endFill();
ball.x = app.view.width / 2;
ball.y = 100;
app.stage.addChild(ball);

let direction = 1;   // 1 = down, -1 = up
let speed = 100;     // pixels per second
let bounceInterval = 1000; // ms per bounce
let timer = 0;

app.ticker.add((delta) => {
  const dt = delta / app.ticker.FPS; // seconds since last frame
  if (isNaN(dt)) return;

  timer += dt * 1000;

  if (timer >= bounceInterval) {
    direction *= -1; // flip direction
    timer = 0;
  }

  ball.y += direction * speed * dt;

  // clamp inside canvas
  if (ball.y < 20) ball.y = 20;
  if (ball.y > 480) ball.y = 480;
});