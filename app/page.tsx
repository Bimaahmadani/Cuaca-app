// import { useState } from 'react';
// import WeatherForm from './component/WeatherForm'
import WeatherApp from './component/WeatherApp';

export default function Home() {
  // const [city, setCity] = useState ("");
  // const [weather, setWeather] = useState(null);

  // const fetchWeather = async () =>{
  //   const url =`https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${city}?key=${process.env.NEXT_PUBLIC_VISUALCR_API_KEY}`
  //   const response = await fetch (url)
  //   const data = await response.json();
  //   setWeather(data);
  // }

  return(
      <WeatherApp />
  )
 
}
