let apiKey = "341637e84ecbcd5e3d35f6ed1f2f4677"
let apiUrl= "https://api.openweathermap.org/data/2.5/weather?units=metric&q="

let searchBox=document.getElementById('searchInp')
let searchBtn=document.getElementById('searchBtn')

async function checkWeather(city) {
    let response =await fetch(apiUrl +city + `&appid=${apiKey}`)
    let data =await response.json()
    console.log(data);
    document.getElementById('city').innerHTML = data.name;
    document.getElementById('temp').innerHTML = data.main.temp +"°C";
    document.getElementById('humidity').innerHTML = data.main.humidity + "%";
    document.getElementById('wind').innerHTML = data.wind.speed + "km/h";

document.getElementById('weather').style.display="block"
}
searchBtn.addEventListener('click', ()=>{
checkWeather(searchBox.value)
})

