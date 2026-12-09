import { useEffect, useState } from 'react';
import CityCard from '../components/CityCard'

export default function Cities() {
    const [cities, setCities] = useState([]);
    const [search, setSearch] = useState('');

    useEffect(() => {
        // Request data from backend
        fetch('https://city-snapshot-backend.onrender.com/api/cities')
            .then(res => res.json())
            .then(data => {setCities(data)})
            
            .catch(error => console.error('Error fetching cities:', error));
    }, []);

    const filteredCities = cities.filter(city => 
        city.name.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <main>
            <h1>Explore Cities</h1>
            <input 
                type="text"
                placeholder="Search cities..."
                value={search}
                onChange={e => setSearch(e.target.value)}
            />


            {/* Display each city */}
            {filteredCities.map(city => (
                <CityCard key={city._id} city={city} />
            ))}
        </main>
    );
}

