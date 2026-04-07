import { useState } from 'react';
import './App.css';
import Search from './components/Search';
import WeatherContainer from './components/weather-components/WeatherContainer';

function App() {
  const [response, setResponse] = useState({});
  const [searchInput, setSearchinput] = useState('');
  const [population, setPopulation] = useState(0);

  function getBackgroundClass(response: any): string {
    if (!response?.weather) return 'bg-default';

    const main = response.weather?.[0]?.main;

      switch(main) {
        case 'Clear': return 'bg-clear';
        case 'Clouds': return 'bg-cloudy';
        case 'Rain':
        case 'Drizzle': return 'bg-rainy';
        case 'Thunderstorm': return 'bg-thunder';
        case 'Snow': return 'bg-snow';
        case 'Dust': 
        case 'Sand': return 'bg-dusty';
        case 'Mist':
        case 'Fog':
        case 'Haze':
        case 'Smoke':
        case 'Squall': 
        case 'Ash':
        case 'Tornado': return 'bg-fog';
        default: return 'bg-default';
      }
  }

  async function getWeather() {
    try {
      const requestURL = `https://api.openweathermap.org/data/2.5/weather?q=${searchInput}&units=metric&appid=01a11e5d6c6d5e5c9108e9a94a6736e6`;
      const res = await fetch(requestURL);
      const data = await res.json();
      setResponse(data);
      console.log(data);

      try {
        const countryCode = data.sys.country;
        const countryRes = await fetch(`https://restcountries.com/v3.1/alpha/${countryCode}`);
        const countryData = await countryRes.json();
        setPopulation(countryData?.[0]?.population ? countryData[0].population : 0);
      } catch {
        setPopulation(0);
      }

    } catch (error) {
      console.log(error);
    }
  }

  function handleSearchInput(event: React.ChangeEvent<HTMLInputElement>) {
    setSearchinput(event.target.value);
  }

  return (
    <div className={`container ${getBackgroundClass(response)}`}>
      <Search onSearchInput={handleSearchInput} getWeather={getWeather} />
      <WeatherContainer response={response} searchInput={searchInput} population={population} />
    </div>
  );
}

export default App;