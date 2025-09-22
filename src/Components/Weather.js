import { useDispatch, useSelector } from 'react-redux'; 
import { fetchWeather } from './redux/slice/weatherSlice';
import { useEffect } from "react";
  
  export default function Weather(){

      const {weatherData,weatherStatus} = useSelector((state) => state.weather);
      console.log("weatheData", weatherData)
      const dispatch = useDispatch();


    useEffect(()=>{
        if(weatherStatus=='idle'){
            console.log("fetching weather data");
            dispatch(fetchWeather());
        }
    },[dispatch,weatherStatus])
    console.log("component mounted");
    return (

      <div style={{
        display: 'flex',
        flexDirection:'column',
        justifyContent:'center',
        alignItems:'center',
        height: '100vh',
        background: 'linear-gradient(to right, #ff004d, #ffcc33)',
        color: 'white',
        fontSize: '2rem'
      }}>
        <h1>Weather App</h1>
        <input type="text" placeholder="Enter city name" />
        <button>Get Weather</button>
      </div>
    );
  }