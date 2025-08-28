document.addEventListener('DOMContentLoaded', () => {
    const cityInput = document.getElementById("city-input");
    const getWeatherBtn = document.getElementById("get-weather-btn");
    const weatherInfo = document.getElementById("weather-info");
    const cityNameDisplay = document.getElementById("city-name");
    const temperatureDisplay = document.getElementById("temperature");
    const descriptionDisplay = document.getElementById("description");
    const errorMessage = document.getElementById("error-message");
    const humidity = document.getElementById("humidity");

    const API_KEY = "d350febd7a028d9949cd3eaeb7d4a480";

    getWeatherBtn.addEventListener('click',async()=>{
        const city = cityInput.value.trim();
        if(!city) return;

        try {
            const weatherdata = await fetchweatherdata(city);
            displayweatherdata(weatherdata);
        } catch (error) {
            showError();
            
        }


    })

    async function fetchweatherdata(city){
        const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${API_KEY}`;

        const response = await fetch(url);
        console.log(typeof response);
        console.log(response);

        if(!response.ok){
            throw new Error("city not found");
        }
        const data = await response.json();
        return data;
    }

    function displayweatherdata(data){
        console.log(data);
        const {name,main,weather} = data;
        cityNameDisplay.textContent=name;
        temperatureDisplay.textContent=`Temperature : ${main.temp}`;
        humidity.textContent=`Humidity : ${main.humidity}`;
        descriptionDisplay.textContent=`Weather : ${weather[0].description}`;
        weatherInfo.classList.remove("hidden");
        errorMessage.classList.add("hidden");



    }

    function showError(){
        weatherInfo.classList.add("hidden");
        errorMessage.classList.remove("hidden");
    }
});