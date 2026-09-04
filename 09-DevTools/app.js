const dogs = [
  { name: "Snickers", age: 2 },
  { name: "hugo", age: 8 },
];

const p = document.querySelector("p");
function makeGreen() {
  p.style.color = "#BADA55";
  p.style.fontSize = "50px";
}

// Regular
console.log("Regular");
// Interpolated

// Styled
console.log("%c Styled CSS", "font-size: 50px; background-color: Green");
// warning!
console.warn("This is a warning msg");
// Error :|
console.error("This is a error msg");

// Info
console.info("This is a info msg");

// Testing
console.assert(1 === 1, "That's not equal to 1");
// clearing
console.clear();
// Viewing DOM Elements
console.log(p);
console.dir(p);
console.clear();
// Grouping together

dogs.forEach((dog) => {
  console.groupCollapsed(`${dog.name}`);
  console.log(`Dog name: ${dog.name}`);
  console.log(`Dog age: ${dog.age}`);
  console.groupEnd(`${dog.name}`);
});
console.clear();
// counting
console.count("Logging");
console.count("Logging");
console.count("Not Logging");
console.count("Logging");
console.count("Not Logging");
console.count("Logging");
console.count("Not Logging");
console.count("Not Logging");
// timing
console.time("Fetching data");
fetch("https://api.tvmaze.com/search/shows?q=Marvel")
  .then((data) => data.json())
  .then((data) => {
    console.timeEnd("Fetching data");
    console.log(data);
  });
// 
console.table(dogs)