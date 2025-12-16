import React, { useState } from 'react'
import { Home, Search, WavesIcon, Wind } from 'lucide-react';


// images
import clearIcon from "./assets/clear.png";
import cloudIcon from "./assets/cloud.png";
import drizzleIcon from "./assets/drizzle.png";
import humidityIcon from "./assets/humidity.png";
import rainIcon from "./assets/rain.png";
import windIcon from "./assets/wind.png";
import snowIcon from "./assets/snow.png";

const WeatherDetial = ({ image, temp, city, country, Lat, log, humidity, wind , cityNotFound , error }) => {

  // console.log(humidity);


  return (
    <>
      <div className='img-report'>
        <img src={image} alt='' width={160} height={160} />
      </div>
      <div className='Detial'>

        <div className='Temp'>
          {temp}
          °c
        </div>
        <div className='location'>
          {city}
        </div>
        <div className='country'>
          {country}
        </div>
      </div>
      <div className='coord'>
        <div>
          <span className='Lat'> Latitude </span>
          <span>{Lat}</span>
        </div>
        <div>
          <span className='Log'> Longitude </span>
          <span>{log}</span>
        </div>
      </div>
      <div className='data-container'>
        <div className='element'>
          <WavesIcon />
          <div className='data'>
            <div className='humidity-percent'>
              {humidity} %
            </div>
            <div className='text'>
              Humidity
            </div>
          </div>
        </div>
        <div className='element'>
          <Wind />
          <div className='data'>
            <div className='humidity-percent'>
              {wind}
            </div>
            <div className='text'>
              Wind Speed
            </div>
          </div>
        </div>

      </div>
    </>

  )

};



const App = () => {
  const [error, SetError] = useState()
  const [text, SetText] = useState()
  const [image, SetImage] = useState()
  const [temp, SetTemp] = useState(0)
  const [city, Setcity] = useState("")
  const [country, Setcountry] = useState("")
  const [Lat, SetLat] = useState(0)
  const [log, SetLog] = useState(0)
  const [humidity, SetHumidity] = useState(0)
  const [Wind, SetWind] = useState(0)
  const [loading, SetLoading] = useState(false)
  const [cityNotFound , SetCityNotFound] = useState(false)


  // here the image for the weathers

  const WeatherIconMap = {
    "01d": clearIcon,
    "01n": clearIcon,
    "02d": cloudIcon,
    "02n": cloudIcon,
    "03d": drizzleIcon,
    "04d": drizzleIcon,
    "03n": drizzleIcon,
    "04n": drizzleIcon,
    "09d": rainIcon,
    "09n": rainIcon,
    "10d": rainIcon,
    "10n": rainIcon,
    "13d": snowIcon,
    "13n": snowIcon,

  }


  // this search  is for used to search and APi Calling !

  const search = async () => {
    SetLoading(true)
    let api_key = '1821a7cfa983d3b428f674cd79afe77a'

    let url = `https://api.openweathermap.org/data/2.5/weather?q=${text}&appid=${api_key}&units=metric`
    
    try {
      let res = await fetch(url)
      let data = await res.json()
      //  if the data got errror this will be displayed 
      
      if (data.cod === "404") {
        console.error("City not Found")
        SetCityNotFound(true)
        SetLoading(true)
        return;
        
      }
      
      // Api data integrations 
        Setcountry(data.sys.country)
        Setcity(data.name);
        SetHumidity(data.main.humidity);
        SetWind(data.wind.speed);
        SetTemp(Math.floor(data.main.temp));
        SetLat(data.coord.lat)
        SetLog(data.coord.lon)
  

        // data icons
        const weatherIconcode = data.weather[0].icon;
        SetImage(WeatherIconMap[weatherIconcode] || clearIcon)
        SetCityNotFound(false);
    }
     
      catch (error) {
        console.error("An error Occured", error.message)
        SetError("kindly mention any city name")
      }
      finally {
        SetLoading(false)
      }
      
    };
    


//  city  name handler for input 
  const handlecity = (e) => {
    SetText(e.target.value)
  }


//  to search the value when the enter is pressed 
  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      search();
    }
  }


  return (
    <div className='container'>
      <div className='input-container'>
        <input type='text' placeholder='Enter city name'
          className='city-input' onChange={handlecity} value={text} onKeyDown={handleKeyDown} />
        <div className='search-icon'>

          <Search width={25} height={25} onClick={() => search()} />
        </div>

      </div>
      <div>
     
        { loading && <div className='loading-message'>
          Loading...
        </div>}
       { error && <div className='error-message'>{error}</div>}
     { cityNotFound &&  <div className='city-not-found'>
         <Home/> City not Found
        </div>}
         {  !loading && !cityNotFound && <WeatherDetial
          image={image}
          temp={temp}
          city={city}
          country={country}
          Lat={Lat}
          log={log}
          wind={Wind}
          humidity={humidity}
          loading={loading}
          cityNotFound={cityNotFound}
        />}
        <p className='copyright'>
          Designed By <span>Surya</span>
        </p>
      </div>
    </div>
  )
}

export default App