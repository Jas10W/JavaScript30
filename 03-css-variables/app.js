const inputs = document.querySelectorAll("input");

inputs.forEach((input) => {
  input.addEventListener("input", updateCSS);
});

function updateCSS(e) {
  const suffix = e.target.dataset.sizing || "";

  document.documentElement.style.setProperty(
    `--${e.target.id}`,
    `${e.target.value}${suffix}`,
  );
}
