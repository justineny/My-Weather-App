let mainTemp = document.querySelector("#temp-h1");
let apiKey = "53dc930b6oadb40e7f859b99et023980";
let url = `https://api.shecodes.io/weather/v1/current?query=${city}&key=${apiKey}&units=imperial`;

function changeInfo(event) {
  event.preventDefault();
  let searchForm = document.querySelector("#form-search");
  let cityName = document.querySelector("#city");
  cityName.innerHTML = searchForm.value;
}

let form = document.querySelector("#search-form");
form.addEventListener("submit", changeInfo);

axios.get(url).then(changeInfo);
