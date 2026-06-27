const keys = document.querySelectorAll(".key");

keys.forEach((key) => {
  key.addEventListener("transitionend", removeTransition);
});

function removeTransition(e) {
  if (e.propertyName !== "transform") return;
  this.classList.remove("animate");
}

const triggerDrum = (e) => {
  const keyElement = document.querySelector(`.key[data-key="${e.code}"]`);
  const audioElement = document.querySelector(`audio[data-key="${e.code}"]`);

  if (!keyElement || !audioElement) return;

  keyElement.classList.add("animate");
  audioElement.currentTime = 0;
  audioElement.play();
};

window.addEventListener("keydown", triggerDrum);
