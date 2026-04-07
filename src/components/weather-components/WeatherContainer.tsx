import WeatherInfo from "./WeatherInfo"
import LocationInfo from "./LocationInfo"
function WeatherContainer({response, searchInput, population}: {response: object, searchInput: string, population?: number}) {
  return (
    <div className="weather-container">
        <WeatherInfo response={response}/>
        <LocationInfo searchInput={searchInput} population={population}/>
    </div>
  )
}

export default WeatherContainer