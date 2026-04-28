import axios from 'axios';
import { useEffect, useState } from 'react';
import "./Countries.css";

export default function Countries() {
    const [countries, setCountries] = useState([]);
    const [query, setQuery] = useState('');


    useEffect(() => {
        const fetchAllCountries = async () => {
            try {
                const res = await axios.get('https://countries-search-data-prod-812920491762.asia-south1.run.app/countries');
                console.log('All countries:', res.data);
                setCountries(res.data);
            } catch (error) {
                console.error('Error fetching countries:', error);
            }
        };
        fetchAllCountries();
    }, []);


    const filteredCountries = countries.filter(country =>
        country.common.toLowerCase().includes(query.toLowerCase())
    );

    return (
        <div>
            <input 
                type='text' 
                value={query} 
                onChange={(e) => setQuery(e.target.value)} 
                className="searchInput" 
                placeholder='search for countries...'
            />
            <div className='countriesContainer'>
                {filteredCountries.map((country, idx) => (
                    <div key={idx} className='countryCard'>
                        <img src={country.png} alt={country.common} />
                        <p>{country.common}</p>
                    </div>
                ))}
            </div>
        </div>
    );
}