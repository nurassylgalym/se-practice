// Truck Run: a small lane game on game.html. The truck drives up a three-lane road; cars come towards it.
// Change lanes with ← → (or A / D), the buttons under the road, or a tap on the left or right half of the road.
// Needs i18n.js first (window.i18n).
(function () {
  const { t } = window.i18n;

  const canvas = document.getElementById("game-canvas");
  const ctx = canvas.getContext("2d");
  const overlay = document.getElementById("game-overlay");
  const status = document.getElementById("game-status");
  const startButton = document.getElementById("game-start");
  const bestText = document.getElementById("game-best");

  // ---------- Settings ----------
  const W = canvas.width;              // 360
  const H = canvas.height;             // 560
  const LANES = 3;
  const LANE_W = W / LANES;
  const TRUCK = { w: 58, h: 104, y: H - 130 };
  const CAR = { w: 50, h: 80 };
  const START_SPEED = 230;             // pixels per second
  const MAX_SPEED = 560;
  const SPEED_UP = 5;                  // pixels per second, every second
  const ROW_GAP = 380;                 // road travelled between two rows of cars (at least)
  const PIXELS_PER_KM = 4000;          // only for the score shown to the player
  const COLORS = { road: "#1b1b1b", line: "#d6d6d1", acid: "#d4ff1f", ink: "#0a0a0a", cars: ["#d6d6d1", "#ffffff", "#8a8a85"] };

  // ---------- State ----------
  let state;              // "ready" | "playing" | "over"
  let truckLane, truckX;  // the lane the truck goes to, and where it is drawn now
  let cars, speed, distance, nextRow, lineOffset, lastTime;
  let freeLanes;          // lanes the last row of cars left open
  let best = readBest();

  const laneCenter = (lane) => lane * LANE_W + LANE_W / 2;
  const km = (pixels) => (pixels / PIXELS_PER_KM).toFixed(1);

  function reset() {
    truckLane = 1;
    truckX = laneCenter(1);
    cars = [];
    speed = START_SPEED;
    distance = 0;
    nextRow = 300;
    freeLanes = [0, 1, 2];
    lineOffset = 0;
  }

  // ---------- Best score (kept in this browser only) ----------
  function readBest() {
    try { return Number(localStorage.getItem("truckBest")) || 0; } catch (e) { return 0; }
  }

  function saveBest(value) {
    try { localStorage.setItem("truckBest", String(value)); } catch (e) { /* private mode: not saved */ }
  }

  // ---------- Game flow ----------
  function start() {
    reset();
    state = "playing";
    overlay.hidden = true;
    canvas.scrollIntoView({ block: "center", behavior: "smooth" });
    lastTime = performance.now();
    requestAnimationFrame(loop);
  }

  function gameOver() {
    state = "over";
    if (distance > best) { best = distance; saveBest(best); }
    bestText.textContent = km(best);
    status.textContent = t("game.over").replace("{km}", km(distance));
    startButton.textContent = t("game.again");
    overlay.hidden = false;
    startButton.focus();
  }

  function move(step) {
    if (state !== "playing") return;
    truckLane = Math.min(LANES - 1, Math.max(0, truckLane + step));
  }

  // A row of cars blocks one lane, sometimes two, never all three.
  // Two blocked lanes never come twice in a row, and their open lane was also open in the row before,
  // so there is always a way through.
  function addRow() {
    let open;
    if (freeLanes.length > 1 && Math.random() < 0.25) {
      open = [freeLanes[Math.floor(Math.random() * freeLanes.length)]];
    } else {
      const blockedLane = Math.floor(Math.random() * LANES);
      open = [0, 1, 2].filter((lane) => lane !== blockedLane);
    }
    freeLanes = open;
    const lanes = [0, 1, 2].filter((lane) => !open.includes(lane));
    for (const lane of lanes) {
      cars.push({ lane, y: -CAR.h, color: COLORS.cars[Math.floor(Math.random() * COLORS.cars.length)] });
    }
  }

  function update(seconds) {
    const step = speed * seconds;
    distance += step;
    lineOffset = (lineOffset + step) % 80;
    speed = Math.min(MAX_SPEED, speed + SPEED_UP * seconds);

    nextRow -= step;
    if (nextRow <= 0) { addRow(); nextRow = Math.max(ROW_GAP, speed * 1.1); } // about a second between rows

    for (const car of cars) car.y += step;
    cars = cars.filter((car) => car.y < H);

    // Slide to the chosen lane instead of jumping.
    truckX += (laneCenter(truckLane) - truckX) * Math.min(1, seconds * 18);

    if (cars.some(hitsTruck)) gameOver();
  }

  // Boxes overlap, with 10 px of mercy on every side.
  function hitsTruck(car) {
    const carX = laneCenter(car.lane);
    return Math.abs(carX - truckX) < (CAR.w + TRUCK.w) / 2 - 10 &&
           car.y + CAR.h - 10 > TRUCK.y && car.y + 10 < TRUCK.y + TRUCK.h;
  }

  function loop(now) {
    if (state !== "playing") return;
    const seconds = Math.min(0.05, (now - lastTime) / 1000); // a slow frame never jumps far
    lastTime = now;
    update(seconds);
    draw();
    requestAnimationFrame(loop);
  }

  // ---------- Drawing ----------
  function draw() {
    ctx.fillStyle = COLORS.road;
    ctx.fillRect(0, 0, W, H);

    // Dashed lane lines that move with the road.
    ctx.fillStyle = COLORS.line;
    for (let lane = 1; lane < LANES; lane++) {
      for (let y = -80 + lineOffset; y < H; y += 80) ctx.fillRect(lane * LANE_W - 2, y, 4, 40);
    }

    for (const car of cars) drawCar(laneCenter(car.lane), car.y, car.color);
    drawTruck(truckX, TRUCK.y);

    // Distance in the corner.
    ctx.fillStyle = COLORS.acid;
    ctx.fillRect(10, 10, 112, 34);
    ctx.fillStyle = COLORS.ink;
    ctx.font = "700 18px 'IBM Plex Mono', monospace";
    ctx.fillText(`${km(distance)} ${t("game.km")}`, 20, 33);
  }

  function drawTruck(x, y) {
    const left = x - TRUCK.w / 2;
    ctx.fillStyle = COLORS.acid;                       // cab
    ctx.fillRect(left + 6, y, TRUCK.w - 12, 34);
    ctx.fillStyle = COLORS.ink;                        // windscreen
    ctx.fillRect(left + 12, y + 6, TRUCK.w - 24, 12);
    ctx.fillStyle = COLORS.acid;                       // trailer
    ctx.fillRect(left, y + 40, TRUCK.w, TRUCK.h - 40);
    ctx.strokeStyle = COLORS.ink;
    ctx.lineWidth = 4;
    ctx.strokeRect(left + 2, y + 42, TRUCK.w - 4, TRUCK.h - 44);
    ctx.fillStyle = COLORS.ink;
    ctx.font = "16px 'Rubik Mono One', sans-serif";
    ctx.fillText("NG", left + 11, y + 80);
  }

  function drawCar(x, y, color) {
    const left = x - CAR.w / 2;
    ctx.fillStyle = color;
    ctx.fillRect(left, y, CAR.w, CAR.h);
    ctx.fillStyle = COLORS.ink;                        // the car faces the truck: windscreen at the bottom
    ctx.fillRect(left + 8, y + CAR.h - 30, CAR.w - 16, 14);
    ctx.fillRect(left + 8, y + 12, CAR.w - 16, 10);
  }

  // ---------- Controls ----------
  document.addEventListener("keydown", (event) => {
    const key = event.key.toLowerCase();
    if (key === "arrowleft" || key === "a") { move(-1); event.preventDefault(); }
    if (key === "arrowright" || key === "d") { move(1); event.preventDefault(); }
  });

  canvas.addEventListener("pointerdown", (event) => {
    const box = canvas.getBoundingClientRect();
    move(event.clientX - box.left < box.width / 2 ? -1 : 1);
  });

  document.getElementById("game-left").addEventListener("click", () => move(-1));
  document.getElementById("game-right").addEventListener("click", () => move(1));
  startButton.addEventListener("click", start);

  // Leaving the tab ends the run instead of crashing unseen.
  document.addEventListener("visibilitychange", () => {
    if (document.hidden && state === "playing") gameOver();
  });

  // ---------- First screen ----------
  reset();
  state = "ready";
  bestText.textContent = km(best);
  status.textContent = t("game.ready");
  draw();
})();
