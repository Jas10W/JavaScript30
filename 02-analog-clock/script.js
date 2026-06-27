"use strict";

const secondHand = document.querySelector(".second-hand");
const minuteHand = document.querySelector(".minute-hand");
const hourHand = document.querySelector(".hour-hand");

const SECOND = 1000;

function rotateClock(hand, currAngle) {
  hand.style.transform = `rotate(${currAngle + 90}deg)`;
}

function updateClock() {
  const now = new Date();

  const secs = now.getSeconds();
  const mins = now.getMinutes();
  const hours = now.getHours() % 12;

  const secondAngle = secs * 6;
  const minuteAngle = mins * 6 + secs * (6 / 60);
  const hourAngle = hours * 30 + mins * (30 / 60) + secs * (30 / 3600);

  rotateClock(secondHand, secondAngle);
  rotateClock(minuteHand, minuteAngle);
  rotateClock(hourHand, hourAngle);
}

updateClock();
setInterval(updateClock, SECOND);

let isflip = false;
setInterval(() => {
  isflip = !isflip;
  secondHand.style.backgroundColor = isflip ? "darkblue" : "black";
}, SECOND);

if (secs === 0) {
  secondHand.style.transition = "none";
} else {
  secondHand.style.transition = "";
}
