const api = {
    key: '3724d4ec949c7b455c91073dad9d1401',
    base: 'https://api.openweathermap.org/data/2.5/weather'
};


let city;


function getWeather(city) {
    fetch(`${api.base}?q=${city}&appid=${api.key}&units=metric`)
        .then((details) => details.json())
        .catch(err => console.error("That city likely doesn't exist!", err));

}

document.getElementById("submit_button").onclick = async function() {
    city = document.getElementById("city_text").value;

    getWeather(city);

};


