document.addEventListener('DOMContentLoaded', () => {

    const container = document.querySelector('.container');
    const searchButton = document.querySelector('.search-box button');
    const searchInput = document.querySelector('.search-box input');
    const weatherBox = document.querySelector('.weather-box');
    const weatherDetails = document.querySelector('.weather-details');
    const loadIndicator = document.querySelector('.load');
    const weatherImage = document.querySelector('.weather-box img');

    searchButton.addEventListener('click', () => {

        const APIKey = 'e52765282595bdefa87a03fbbdebc545';
        const location = searchInput.value;

        if (location === '') return;

        weatherImage.src = '';

        fetch(`https://api.openweathermap.org/data/2.5/weather?q=${location}&units=metric&appid=${APIKey}`)
            .then(response => response.json())
            .then(data => handleWeatherData(data))
            .catch(error => {
                console.error('Error fetching weather data:', error);
                showError404();
            })
            .finally(() => console.log('done'));

    });

    function handleWeatherData(data) {
        if (data.cod === 404) {
            console.log('404');
            showError404();
            return;
        } else {
            updateWeatherUI(data);
        }
    }

    function updateWeatherUI(data) {

        const temperature = document.querySelector('.weather-box .temperature');
        const description = document.querySelector('.weather-box .description');
        const humidity = document.querySelector('.weather-details .humidity span');
        const wind = document.querySelector('.weather-details .wind span');

        switch (data.weather[0].main) {

            case 'Clear':
                weatherImage.src = '67cd302805533e6b1f5a9d7ed0605e9a.jpg';
                break;

            case 'Clouds':
                weatherImage.src = '4699ed62b71ce4c2b51f33c4eb140f63.jpg';
                break;

            case 'Rain':
                weatherImage.src = 'a122b6d0de822bbafd11d84560e87523.jpg';
                break;

            case 'Haze':   // ✅ FIX (uppercase nahi hota)
                weatherImage.src = 'b54cf431b29661ffa6db2459b1a76f3a.jpg';
                break;

            case 'Mist':
            case 'Fog':
                weatherImage.src = '57a48abd52dbf525b74aa05a0d0145dd.jpg';
                break;

            default:
                weatherImage.src = '';
        }

        // ✅ FIXED TEMPERATURE
        const temp = Math.round(data.main.temp);

        temperature.innerHTML = `${temp}<span>°C</span>`;
        description.innerHTML = `${data.weather[0].description}`;
        humidity.innerHTML = `${data.main.humidity}%`;
        wind.innerHTML = `${Math.round(data.wind.speed)} km/h`;

        weatherBox.style.display = 'block';
        weatherDetails.style.display = 'flex';
        weatherBox.classList.add('fadeIn');
        weatherDetails.classList.add('fadeIn');
        container.style.height = '590px';
    }

});