function Search({onSearchInput, getWeather}: {onSearchInput: (event: React.ChangeEvent<HTMLInputElement>) => void, getWeather: () => void}){
  return (
    <div className="search-container">
        <label htmlFor="search"><i className="fa-solid fa-magnifying-glass"></i> Search: </label>
        <input id="search-input" type="text" placeholder="search" onChange={(e) => onSearchInput(e)} onKeyDown={(e) => e.key === 'Enter' && getWeather()}/>
        <button onClick={getWeather}><i className="fa-solid fa-magnifying-glass"></i></button>
    </div>
  )
}

export default Search