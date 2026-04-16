import logo from './logo.svg';
import './App.css';
import btnModule from './Button.module.css'
import Category from './Category';
import axios from 'axios';
import { use, useEffect, useState } from 'react';
function App() {
  let [city, setCity] = useState("");
  let [wDetails, setWDetails] = useState();
  let [isLoading, setIsLoading] = useState(false)




  let getData = (event) => {

    setIsLoading(true);


    fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=751d66e130befad396405dc13796a57c&units=metric`)
      .then((res) => res.json())
      .then((finalRes) => {
        if (finalRes.cod == "404") {
          setWDetails(undefined)
        }
        else {
          setWDetails(finalRes)
        }
        setIsLoading(false)

      })




    event.preventDefault();
    setCity('');
  }
  return (
    <div className='w-[100%] h-[100vh] bg-[#75b4e3]'>
      <div className='max-w-[1320px] mx-auto'>
        <h1 className='font-bold text-[40px] text-white py-[50px]'>Simple Weather App</h1>

        <form onSubmit={getData}>
          <input className='w-[300px] h-[40px]' type='text' placeholder='City Name'
            value={city} onChange={(e) => setCity(e.target.value)}
          /> <button className='h-[40px] w-[80px] bg-indigo-950 text-white'>Submit</button>
        </form>

        <div className='w-[400px] mx-auto shadow-lg bg-white p-[20px] mt-[40px] '>

          <img className={`h-[100px] absolute right-[42%] top-[42%] ${isLoading ? '' : 'hidden'} `}
            src='https://gifdb.com/images/high/loading-circle-blue-ellipse-uszpgae2ri2kdhf6.gif' />


          {wDetails !== undefined
            ?
            <>
              <h2 className='font-bold text-[30px]'>{wDetails.name} <span className='bg-[yellow]'>
                {wDetails.sys.country}
              </span></h2>
              <h2 className='font-bold text-[40px]'>
                {wDetails.main.temp}

              </h2>
              <img src={`http://openweathermap.org/img/w/${wDetails.weather[0].icon}.png`} />
              <br></br>

              <p>{wDetails.weather[0].description}</p>
            </>
            :
            'No data!'

          }



        </div>

      </div>

    </div>

  );
}

export default App;

