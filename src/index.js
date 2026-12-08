let now = new Date();

function updateWeather(response) {
  let cityName = document.querySelector("#city");
  let mainTemp = document.querySelector("#temp-h1");
  let temperature = response.data.temperature.current;
  let weatherCondition = document.querySelector("#weather-condition");
  let windSpeed = document.querySelector("#wind-speed");
  let humidity = document.querySelector("#humidity");
  let icon = document.querySelector("#condition-icon");

  cityName.innerHTML = response.data.city;
  mainTemp.innerHTML = Math.round(temperature) + "°";
  console.log(response);
  weatherCondition.innerHTML = response.data.condition.description;
  windSpeed.innerHTML = "wind speed: " + Math.round(response.data.wind.speed);
  humidity.innerHTML = "humidity: " + response.data.temperature.humidity;
  icon.innerHTML = `<img
                src="${response.data.condition.icon_url}"
                alt="weather icon"
                class="condition-icon"
              />`;

  getForecast(response.data.city);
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

searchCity("New York");

let dayOfWeek = document.querySelector("#day-of-week");
let daysOfWeek = ["Sun", "Mon", "Tue", "Wed", "Thur", "Fri", "Sat"];
dayOfWeek.innerHTML = daysOfWeek[now.getDay()];

let month = document.querySelector("#month");
let months = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];
month.innerHTML = months[now.getMonth()];

let day = document.querySelector("#day");
day.innerHTML = now.getDate();

let hour = document.querySelector("#hour");
let hours = [
  "12",
  "1",
  "2",
  "3",
  "4",
  "5",
  "6",
  "7",
  "8",
  "9",
  "10",
  "11",
  "12",
  "1",
  "2",
  "3",
  "4",
  "5",
  "6",
  "7",
  "8",
  "9",
  "10",
  "11",
];
hour.innerHTML = hours[now.getHours()];
let minute = document.querySelector("#minute");
minute.innerHTML = now.getMinutes();

if (minute.innerHTML.length < 2) {
  minute.prepend("0");
}

function formatDay(timestamp) {
  let date = new Date(timestamp * 1000);
  let days = ["Sun", "Mon", "Tue", "Wed", "Thur", "Fri", "Sat"];

  return days[date.getDay()];
}

function getForecast(city) {
  let apiKey = "53dc930b6oadb40e7f859b99et023980";
  let apiUrl = `https://api.shecodes.io/weather/v1/forecast?query=${city}&key=${apiKey}&units=imperial`;

  axios.get(apiUrl).then(displayForecast);
  console.log(apiUrl);
}

function displayForecast(response) {
  console.log(response.data);

  let forecast = document.querySelector("#forecast");
  let forecastHtml = "";

  response.data.daily.forEach(function (day, index) {
    if (index < 5) {
      forecastHtml =
        forecastHtml +
        `
  <ul class="daily-forecast">
    <li>
      <span class="days" id="forecast-days">
        ${formatDay(day.time)}
      </span>
      <div id="forecast-emojis">
       <img src="${day.condition.icon_url}" class="weather-emoji"/>
      </div>
      <div class="div-temp">
        <span id="forecast-high-temp">${Math.round(day.temperature.maximum)}° </span>
        <span class="low" id="forecast-low-temp">
          ${Math.round(day.temperature.minimum)}°
        </span>
      </div>
    </li>
  </ul>
`;
    }
  });

  forecast.innerHTML = forecastHtml;
}
