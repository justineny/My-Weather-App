function updateWeather(response) {
  let cityName = document.querySelector("#city");
  cityName.innerHTML = response.data.city;
  let mainTemp = document.querySelector("#temp-h1");
  let temperature = response.data.temperature.current;
  
  mainTemp.innerHTML = Math.round(temperature) + "°";
}

function searchCity(city) {
  let apiKey = "53dc930b6oadb40e7f859b99et023980";
  let url = `https://api.shecodes.io/weather/v1/current?query=${city}&key=${apiKey}&units=imperial`;
  axios.get(url).then(updateWeather);
}

function changeInfo(event) {
  event.preventDefault();
  let searchForm = document.querySelector("#form-search");

  searchCity(searchForm.value);
}

let form = document.querySelector("#search-form");
form.addEventListener("submit", changeInfo);

searchCity("Seattle");