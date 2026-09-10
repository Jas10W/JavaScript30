const checkboxes = document.querySelectorAll(".inbox input[type='checkbox']");

let start = null;

const checkboxHandler = (e) => {
  if (!e.shiftKey || start === null || !this.checked) {
    start = [...checkboxes].indexOf(e.target);
    return;
  }

  const end = [...checkboxes].indexOf(e.target);

  let shorterIndex = Math.min(start, end);
  let largerIndex = Math.max(start, end);

  for (let i = shorterIndex; i <= largerIndex; i++) {
    checkboxes[i].checked = true;
  }
  start = end;
};

checkboxes.forEach((checkbox) =>
  checkbox.addEventListener("click", checkboxHandler),
);

// Wes-Bos's implementation

// const checkboxes = document.querySelectorAll('.inbox input[type="checkbox"]');

// let lastChecked;

// function handleCheck(e) {
//   let inBetween = false;
//   if (e.shiftKey && this.checked) {
//     checkboxes.forEach(checkbox => {
//       console.log(checkbox);
//       if (checkbox === this || checkbox === lastChecked) {
//         inBetween = !inBetween;
//         console.log('Starting to check them in between!');
//       }

//       if (inBetween) {
//         checkbox.checked = true;
//       }
//     });
//   }

//   lastChecked = this;
// }

// checkboxes.forEach(checkbox => checkbox.addEventListener('click', handleCheck));
