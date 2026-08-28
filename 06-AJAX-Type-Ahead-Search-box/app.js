const citiesUrl =
  "https://gist.githubusercontent.com/Miserlou/c5cd8364bf9b2420bb29/raw/2bf258763cdddd704f8ffd3ea9a3e81d25e2c6f6/cities.json";

let cities = [];

const fetchCities = async (url) => {
  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`Failed to fetch cities: ${response.status}`);
    }
    cities = await response.json();
  } catch (err) {
    console.error(err);
  }
};

fetchCities(citiesUrl);

const handleSearch = (e) => {
  const searchQuery = e.target.value.toLowerCase().trim();
  if (!searchQuery) {
    renderCities([]);
    return;
  }
  const matchingCities = cities
    .filter(
      ({ city, state }) =>
        city.toLowerCase().includes(searchQuery) ||
        state.toLowerCase().includes(searchQuery),
    )
    .slice(0, 10);
  renderCities(matchingCities);
};

function renderCities(cities) {
  const suggestionsList = document.querySelector(".suggestions");

  suggestionsList.innerHTML = "";
  cities.forEach(({ city, state }) => {
    const li = document.createElement("li");
    li.textContent = `${city}, ${state}`;
    suggestionsList.append(li);
  });
}

const input = document.querySelector("input");
input.addEventListener("input", handleSearch);
