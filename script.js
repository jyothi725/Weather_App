const apiKey = "df1e1bbc53f102d3c118a02b89beece5";
const apiUrl = "https://api.openweathermap.org/data/2.5/weather?&units=metric&appid=df1e1bbc53f102d3c118a02b89beece5&q=";
const searchBox = document.querySelector(".search input");
const searchBtn = document.querySelector(".search button");
const weatherClass = document.querySelector(".weather");
async function checkWeather(city) {
    const response = await fetch(apiUrl + city);
    if(response.status == 404){
        weatherClass.style.display = "none";
        document.querySelector(".error").style.display = "block";
    }
    else{
        var data = await response.json();
        document.querySelector(".city").innerHTML = data.name;
        document.querySelector(".temp").innerHTML = Math.round(data.main.temp) + "°C";
        document.querySelector(".humidity").innerHTML = data.main.humidity + "%";
        document.querySelector(".wind").innerHTML = data.wind.speed + "km/h";
        document.querySelector(".weather_icon").src = `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;
        weatherClass.style.display = "block";
        document.querySelector(".error").style.display = "none";

    }
}
searchBox.addEventListener("keydown", (e)=>{
    if(e.key === "Enter") {
        e.preventDefault();
        searchBtn.click();
    }
});
searchBtn.addEventListener("click", ()=>{
    checkWeather(searchBox.value);
});
