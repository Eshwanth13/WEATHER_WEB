import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import { useState } from 'react';
import './weather.css';
function Searchbox(){
    const API_KEY = "590c6dfad18975b07e0b2c16f780f3f7"; 
    let ini = {
        temp_max : 0,
        temp_min : 0,
        temp : 0,
        humidity : 0,
        pressure : 0,
        feels_like : 0
    }
    let [city,setcity] = useState("");
    let [weather,setweather] = useState(ini);
    function handlechange(event){
        setcity(event.target.value);
    }
    function handlesubmit(event){
        event.preventDefault();
        console.log(city);
        fetchWeatherData(city);
    }
    async function fetchWeatherData(city) {
        let response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
      );
        let jsonresponse  = await response.json();
        let result = {
            temp_max : jsonresponse.main.temp_max,
            temp_min : jsonresponse.main.temp_min,
            temp : jsonresponse.main.temp,
            humidity : jsonresponse.main.humidity,
            pressure : jsonresponse.main.pressure,
            feels_like : jsonresponse.main.feels_like
        }
        setweather(result);
    }
    function resetfun(){
        setcity("");
        setweather(ini);
    }
    return (
        <div className="search-box">
            <h1>Weather Finder</h1>
            <form onSubmit={handlesubmit} className="search-form">
                <TextField 
                    id="outlined-basic" 
                    label="Enter City Name" 
                    variant="outlined" 
                    value={city} 
                    onChange={handlechange} 
                    required 
                    fullWidth
                    InputLabelProps={{ style: { color: "var(--text-muted)" } }}
                    sx={{
                        '& .MuiOutlinedInput-root': {
                            '& fieldset': { borderColor: 'rgba(255, 255, 255, 0.2)' },
                            '&:hover fieldset': { borderColor: 'rgba(255, 255, 255, 0.4)' },
                            '&.Mui-focused fieldset': { borderColor: 'var(--accent)' },
                        },
                        '& .MuiInputBase-input': { color: 'var(--text-main)' }
                    }}
                />
                
                <Button 
                    type="submit" 
                    variant="contained" 
                    className="action-btn"
                    disableElevation
                >
                    SEARCH
                </Button>
            </form>

            <div className={`data-container ${weather.temp !== 0 ? 'visible' : ''}`}>
                <div className="main-temp">
                    <h2>{weather.temp}°C</h2>
                    <p className="feels-like">Feels like {weather.feels_like}°C</p>
                </div>
                
                <div className="data-grid">
                    <div className="data-card">
                        <span className="icon">🌡️</span>
                        <div className="info">
                            <span className="label">Max Temp</span>
                            <span className="value">{weather.temp_max}°C</span>
                        </div>
                    </div>
                    <div className="data-card">
                        <span className="icon">❄️</span>
                        <div className="info">
                            <span className="label">Min Temp</span>
                            <span className="value">{weather.temp_min}°C</span>
                        </div>
                    </div>
                    <div className="data-card">
                        <span className="icon">💧</span>
                        <div className="info">
                            <span className="label">Humidity</span>
                            <span className="value">{weather.humidity}%</span>
                        </div>
                    </div>
                    <div className="data-card">
                        <span className="icon">🌪️</span>
                        <div className="info">
                            <span className="label">Pressure</span>
                            <span className="value">{weather.pressure} hPa</span>
                        </div>
                    </div>
                </div>

                <Button 
                    onClick={resetfun} 
                    variant="outlined" 
                    className="reset-btn"
                >
                    RESET
                </Button>
            </div>
        </div>
    );
}
export default Searchbox;