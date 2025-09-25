import React, { use, useState } from 'react';
import Country from '../Country/Country';
import './Countries.css';
const Countries = ({ countriesaPromise }) => {

    const [VisitedCountries, setVisitedCountries] = useState([])
    const [visitedFlags, setVisitedFlags] = useState([])
    
    const handleVisitedCountries = (country) => {
        console.log('handle visited country Clicked', country);
        const newVisitedCountries = [...VisitedCountries, country]
        setVisitedCountries(newVisitedCountries)
    }


    const handleVisitedFlag = (flag) => {
        const newVisitedFlags = [...visitedFlags, flag];
        setVisitedFlags(newVisitedFlags)
    }

    const countriesData = use(countriesaPromise);;
    const countries = countriesData.countries;
    return (
        <div>
            <h1>IN the countries: {countries.length}</h1>
            <h3>Visited Countries: {VisitedCountries.length } </h3>
            <h3>Total Flags Visited: {visitedFlags.length}</h3>
            <ol>
                {
                    VisitedCountries.map(country => <li key={country.cca3.cca3}>{country.name.common}</li>)
                }
            </ol>

            <div className='visited-flags-container'>
                {
                    visitedFlags.map((flag, index) => <img key={index} src={flag}></img>)
                }
            </div>
            <div className='countries'>
            {
                countries.map(country => <Country
                    key={country.cca3.cca3}
                    country={country}
                    handleVisitedCountries = {handleVisitedCountries}
                    handleVisitedFlag ={handleVisitedFlag}
                    >
                    </Country>)
            }
            </div>
        </div>
    );
};

export default Countries;