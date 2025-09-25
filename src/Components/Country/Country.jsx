import React, { useState } from 'react';
import './Country.css'
const Country = ({country, handleVisited, handleVisitedCountryInfo}) => {

    const [status, setStatus] = useState(false)

    const handleStatus = () =>{
        const newStatus = !status
        setStatus(newStatus)
        handleVisitedCountryInfo(country)
    }

    return (
        <div className={`countryDiv ${status? 'countryVisitedBg' : ''}`}>
            <h3>Country Name: {country.name.common}</h3>
            <p>Capital: {country.capital.capital[0]}</p>
            <p>Continent: {country.continents.continents[0]}</p>
            <p>Population: {country.population.population}</p>
            <img src={country.flags.flags.png} className='flag' alt="" /><br></br>
            <button onClick={handleVisited}>Count as Visited</button>
            <button onClick={handleStatus}>{status ? "visited" : "Not visited"}</button>
            

        </div>
    );
};

export default Country;