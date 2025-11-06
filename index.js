
const weatherform=document.querySelector(".weatherform");
const cityinput=document.querySelector(".cityinput");
const card=document.querySelector(".card");

weatherform.addEventListener("submit",async event=>{
  event.preventDefault();
  const city=cityinput.value;
  
  if(city){
    try{
       const weatherdata=await getWeatherdata(city);
       displayWeather(weatherdata);
    }
    catch(error){
      console.error(error);
      displayError(error);
      
    }
  }
  else{
    displayError("Could not Find Weather")
  }
});

async function getWeatherdata(city){
    const apiurl=`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apikey}
`;
   const reponse=await fetch(apiurl);
   if(!reponse.ok){
    throw new Error("Could not fetch weather data");
   }
    return await reponse.json();
}
function displayWeather(data){
  let {name:city,
    main:{temp,humidity},
    weather:[{description,id}]
  }=data;
  card.textContent="";
  card.style.display="flex";
  const cityname=document.createElement("h1");
  const tempdisp=document.createElement("p");
  const humiditydisp=document.createElement("p");
  const despdisp=document.createElement("p");
  const weatheremoji=document.createElement("p");

  
  cityname.textContent=city;
  tempdisp.textContent=`${((temp-273.15)*(9/5)+32).toFixed(1)}°F`;
  humiditydisp.textContent=`Humidity: ${humidity}%`;
  despdisp.textContent=description;
  weatheremoji.textContent=getWeatherEmoji(id);


  cityname.classList.add("citydisp");
  tempdisp.classList.add("tempdisp");
  humiditydisp.classList.add("humiditydisp");
  despdisp.classList.add("despdisp");
  weatheremoji.classList.add("weatheremoji");

  card.append(cityname);
  card.append(temp);
  card.append(humiditydisp);
  card.append(despdisp);
  card.append(weatheremoji);

}
function getWeatherEmoji(weatherId){
    switch (true) {
      case (weatherId>=200 && weatherId<300):
        return "☁️";
      case (weatherId>=300 && weatherId<400):
        return "☁️";
      case (weatherId>=400 && weatherId<300):
        return "☁️";
      case (weatherId>=600 && weatherId<500):
        return "❄️";
      case (weatherId===800):
        return "☀️";
      case (weatherId>=801 && weatherId<810):
        return "☁️";
      default:
        return "❓";
    }
}
function displayError(msg){
  const errorresult=document.createElement("p");
   errorresult.textContent=msg;
  errorresult.classList.add("errordisp");
  card.textContent="";
  card.style.display="flex";
  card.append(errorresult);
  
}