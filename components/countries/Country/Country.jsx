import React, { useState } from 'react';
import './Country.css'
const Country = ({ country, handleVisitedCountries, handleVisitedFlag }) => {
    const [Visited, setVisited] = useState(false)
    const handleVisited = () => {
        // basic system
        // if(Visited){
        //     setVisited(false)
        // }else{
        //     setVisited(true)
        // }

        // second system
        // setVisited(Visited ? false : true)

        // thied system
        setVisited(!Visited)
        handleVisitedCountries(country)
    }

    return (
        <div className={`country ${Visited && 'country-visited'}`}>
            <img src={country?.flags?.flags?.png} alt={country.flags.flags.alt} />
            <h3>Common Name: {country.name.common}</h3>
            <h2>Region: {country.region.region}</h2>
            <p>Population: {country.population.population}</p>
            <p>Area: {country.area.area} {country.area.area >
                300000 ? "Big Country" : 'Smal Country'} </p>
            <button onClick={handleVisited}>
                {Visited ? 'Visited' : 'Not Visited'}
            </button>
            <button onClick={() => {handleVisitedFlag(country?.flags?.flags?.png)}}>Add Visited Flag</button>
        </div>
    );
};

export default Country;


/**
 * 1. inline css (style object)
 * 2. 
 * 
 * */ 