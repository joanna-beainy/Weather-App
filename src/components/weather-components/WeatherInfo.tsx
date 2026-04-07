function WeatherInfo({ response }: { response: any }) {

  function getWeatherIcon(main: string): string {
    switch(main) {
      case 'Clear':       return 'fa-solid fa-sun';
      case 'Clouds':      return 'fa-solid fa-cloud';
      case 'Rain':        return 'fa-solid fa-cloud-rain';
      case 'Drizzle':     return 'fa-solid fa-cloud-drizzle';
      case 'Thunderstorm':return 'fa-solid fa-cloud-bolt';
      case 'Snow':        return 'fa-solid fa-snowflake';
      case 'Mist':
      case 'Fog':
      case 'Haze':        return 'fa-solid fa-smog';
      case 'Smoke':       return 'fa-solid fa-smoke';
      case 'Dust':
      case 'Sand':        return 'fa-solid fa-wind';
      case 'Squall':      return 'fa-solid fa-tornado';
      case 'Ash':         return 'fa-solid fa-volcano';
      case 'Tornado':     return 'fa-solid fa-tornado';
      default:            return 'fa-solid fa-cloud';
    }
  }


  if (!response || !response.main) {
    return <div className="info-card"><p>Search a city to see weather.</p></div>;
  }

  const { name, main, weather, wind, clouds, sys } = response;
  const weatherIcon = getWeatherIcon(weather[0].main);

  return (
    <div className="info-card">
      <h2><i className="fa-solid fa-location-dot"></i> {name}, {sys?.country}</h2>
      <p><i className={weatherIcon}></i> {main.temp}°C (feels like {main.feels_like}°C) — {weather[0].description}</p>
      <p><i className="fa-solid fa-wind"></i> Wind: {wind.speed} km/h</p>
      <p><i className="fa-solid fa-cloud"></i> Clouds: {clouds.all}%</p>
      <p><i className="fa-solid fa-droplet"></i> Humidity: {main.humidity}%</p>
      <p><i className="fa-solid fa-gauge"></i> Pressure: {main.pressure} hPa</p>
    </div>
  );
}

export default WeatherInfo;