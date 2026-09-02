const canvas = document.querySelector("#draw");
const context = canvas.getContext("2d");
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

context.strokeStyle = null;
context.lineJoin = "round";
context.lineCap = "round";
context.lineWidth = 100;
// context.globalCompositeOperation = "multiply";

let isDrawing = false;
let lastX = 0;
let lastY = 0;
let hue = 0;
let increasing = false;

const draw = (e) => {
  if (!isDrawing) return;
  context.strokeStyle = `hsl(${hue}, 100%, 50%)`;

  context.beginPath();
  context.moveTo(lastX, lastY);
  context.lineTo(e.offsetX, e.offsetY);
  context.stroke();

  [lastX, lastY] = [e.offsetX, e.offsetY];

  hue += 10;
  if (hue >= 360) hue = 0;

  if (context.lineWidth >= 90) {
    increasing = false;
  }
  if (context.lineWidth <= 20) {
    increasing = true;
  }

  if (increasing) {
    context.lineWidth++;
  } else {
    context.lineWidth--;
  }
};

canvas.addEventListener("mousemove", draw);
canvas.addEventListener("mousedown", (e) => {
  isDrawing = true;
  [lastX, lastY] = [e.offsetX, e.offsetY];
});
canvas.addEventListener("mouseup", () => {
  isDrawing = false;
});
canvas.addEventListener("mouseout", () => {
  isDrawing = false;
});
