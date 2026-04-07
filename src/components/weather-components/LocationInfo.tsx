function LocationInfo({searchInput, population}: {searchInput: string, population?: number}) {

  const today = new Date().toLocaleDateString('en-US', {
    weekday: 'long', month: 'long', day: 'numeric', year: 'numeric'
  });

  return (
    <div className="info-card">
      <h2>{searchInput && <i className="fa-solid fa-earth-americas"></i>} {searchInput}</h2>
      <p><i className="fa-solid fa-calendar-day"></i> {today}</p>
      <p>{population ? <><i className="fa-solid fa-people-group"></i> Population: {population.toLocaleString()}</> : ''}</p>
    </div>
  )
}

export default LocationInfo