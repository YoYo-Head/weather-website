const api = {
    key: '3724d4ec949c7b455c91073dad9d1401',
    base: 'https://api.openweathermap.org/data/2.5/weather'
};


let city;


async function getCity(city) {

    try {
        await axios.get(`${api.base}?q=${city}&appid=${api.key}&units=metric`);
        console.log("real")
        return true
        
    } 
    catch (error) {
        return false
    }    

};

let isRealCity

document.getElementById("submit_button").onclick = async function() {
    city = document.getElementById("city_text").value;

    isRealCity = getCity(city);

    

    if (isRealCity) {
        console.log("city: " + city);

        window.location.href = `/weather-website/weather/index.html?city=${encodeURIComponent(city)}`;
    }
    else if (!isRealCity) {
        console.log("not real city")
    }
    else {
        console.log("not a boolean :/")
    }

};


