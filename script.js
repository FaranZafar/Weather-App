const apiKey = "5d2bbb7397399ab9307bd387453d9390";

const city = document.getElementById("city");

const searchBtn = document.getElementById("searchBtn");

async function getWeather(){

    if(city.value === ""){

        alert("Enter City");

        return;

    }

    const url =
`https://api.openweathermap.org/data/2.5/weather?q=${city.value}&units=metric&appid=${apiKey}`;

    try{

        const response = await fetch(url);

        if(!response.ok){

            throw new Error("City Not Found");

        }

        const data = await response.json();

        displayWeather(data);

    }

    catch(error){

        alert(error.message);

    }

}

function displayWeather(data){

    document.getElementById("cityName").innerHTML =
    `${data.name}, ${data.sys.country}`;

    document.getElementById("temp").innerHTML =
    `${data.main.temp} °C`;

    document.getElementById("condition").innerHTML =
    data.weather[0].main;

    document.getElementById("humidity").innerHTML =
    `Humidity : ${data.main.humidity}%`;

    document.getElementById("wind").innerHTML =
    `Wind : ${data.wind.speed} km/h`;

}

searchBtn.addEventListener("click",getWeather);