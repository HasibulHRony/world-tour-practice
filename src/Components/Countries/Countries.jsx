import React, { use, useState } from 'react';
import Country from '../Country/Country';
import './Countries.css'
const Countries = ({ allCountriesPromises }) => {
    const allCountriesData = use(allCountriesPromises)
    const allCountries = allCountriesData.countries

    const [visitedCount, setVisitedCount] = useState(0)
    const [visitedDec, setVisitedDec] = useState([])

    const handleVisited = () => {
        const visitedCountry = visitedCount + 1;
        setVisitedCount(visitedCountry)
    }

    const handleVisitedCountryInfo = (country) => {
        console.log("about clicking country img", country)
        const newVisitedDec = [...visitedDec, country]
        setVisitedDec(newVisitedDec)
    }


    // console.log(allCountries)
    return (
        <div>
            <h1>Countries Visited: {visitedCount} </h1>
            <h1>Country i have visited with dec array: {visitedDec.length} </h1>
            <div>
                <h2>Visited Countries Flags</h2>
                {
                    visitedDec.map((element, index)=>{
                        return(
                            <img key={index} src={element.flags.flags.png} className='imgClass'></img>
                        )
                    })
                }
                <h2>visited countries Names: </h2>
                <ol>
                    {
                        visitedDec.map((cName, id)=>{
                            return(
                                <li key={id}>{cName.name.common}</li>
                            )
                        })
                    }
                </ol>
            </div>
            <div className='countryContainer'>
                {
                    allCountries.map((country) => {
                        // console.log(country)
                        return (
                            <Country handleVisitedCountryInfo={handleVisitedCountryInfo} handleVisited={handleVisited} country={country} key={country.ccn3.ccn3}></Country>
                        )
                    })
                }
            </div>
        </div>
    );
};

export default Countries;