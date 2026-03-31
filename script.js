const apiKey = "zpka_fda779443e4b4ab6b0a8bb8af93eb7aa_37bc88be";

async function searchWeather() {
    const city = document.getElementById("inputBox").value.trim();

    if (!city) {
        alert("Enter city name");
        return;
    }

    try {
        // STEP 1: Get Location Key
        const locationRes = await fetch(
            `https://dataservice.accuweather.com/locations/v1/cities/search?apikey=${apiKey}&q=${city}`
        );

        const locationData = await locationRes.json();

        if (!locationData || locationData.length === 0) {
            alert("City not found");
            return;
        }

        const locationKey = locationData[0].Key;
        const cityName = locationData[0].LocalizedName;

        // STEP 2: Get Current Weather
        const weatherRes = await fetch(
            `https://dataservice.accuweather.com/currentconditions/v1/${locationKey}?apikey=${apiKey}&details=true`
        );

        const weatherData = await weatherRes.json();
        const data = weatherData[0];

        console.log(data);

        // Update UI
        document.getElementById("cityName").innerText = cityName;

        document.getElementById("temp").innerText =
            data.Temperature.Metric.Value + "°C";

        document.getElementById("description").innerText =
            data.WeatherText;

        document.getElementById("feels_like").innerText =
            data.RealFeelTemperature.Metric.Value + "°C";

        document.getElementById("humidity").innerText =
            data.RelativeHumidity + "%";

        document.getElementById("cloud_pct").innerText =
            data.CloudCover + "%";

        document.getElementById("wind_speed").innerText =
            data.Wind.Speed.Metric.Value + " km/h";

        // Sunrise / Sunset (safe handling)
        document.getElementById("sunrise").innerText =
            data.Sun && data.Sun.Rise
                ? new Date(data.Sun.Rise).toLocaleTimeString()
                : "N/A";

        document.getElementById("sunset").innerText =
            data.Sun && data.Sun.Set
                ? new Date(data.Sun.Set).toLocaleTimeString()
                : "N/A";

        // Weather Icon
        document.getElementById("icon").src =
            `https://developer.accuweather.com/sites/default/files/${String(data.WeatherIcon).padStart(2, "0")}-s.png`;

    } catch (error) {
        alert("Error fetching data");
        console.log(error);
    }
}

// Default load
window.onload = () => {
    document.getElementById("inputBox").value = "Delhi";
    searchWeather();
};