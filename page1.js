const city_temp = document.getElementById("city");
const temper = document.getElementById("temperature");
const search = document.getElementById("search");
const btn = document.getElementById("sbtbtn");
const popuation = document.getElementById("population");
const isday = document.getElementById("isday");
const windspeed = document.getElementById("windspeed");
const popup = document.getElementById("popup");
const xbtn = document.getElementById("xbtn");
window.onload = automatic;
let city_name = "";
btn.addEventListener("click", () => {
  city_name = search.value.trim();

  fetcher(city_name);
});

async function fetcher(city_name) {
  
  try {
    let response = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${city_name}`);
    let data = await response.json();

    console.log(data);

    const lat = data.results[0].latitude;
    const lon = data.results[0].longitude;

    tempfetcher(lat, lon);
  } catch (error) {
     popup.classList.add("popup-new");
     console.log(`${error}`);
  }
}

async function tempfetcher(lat, lon) {
  try {
    const tempresponse = await fetch(
      `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true`,
    );
    const tempdata = await tempresponse.json();

    console.log(tempdata);
    
    city_temp.innerHTML = `${city_name.toUpperCase()}` ;
    temper.innerHTML = `${tempdata.current_weather.temperature} ${tempdata.current_weather_units.temperature}`;
    population.innerHTML = `${tempdata.current_weather.winddirection} ${tempdata.current_weather_units.winddirection}`;
    if (tempdata.current_weather.is_day === 1) {
      isday.innerHTML = "Day";
    }
    else{
      isday.innerHTML = "Night";
    }
    windspeed.innerHTML = `${tempdata.current_weather.windspeed} ${tempdata.current_weather_units.windspeed}`;

    search.value = "";
  } catch (error) {
   
    console.log(`${error}`);
  }
}



function automatic() {
  navigator.geolocation.getCurrentPosition((position) => {
    const latti = position.coords.latitude;
    const longi = position.coords.longitude;
    console.log(latti, longi);
   
    tempfetcher(latti, longi);
  });
}

xbtn.addEventListener("click",()=>{
  popup.classList.remove("popup-new");
  search.value = "";
})