import { useEffect, useState } from 'react';
import CityCard from '../components/CityCard'

export default function Cities() {
    const [cities, setCities] = useState([]);

    useEffect(() => {
        // Request data from backend
        fetch('https://city-snapshot-backend.onrender.com/api/cities')
            .then(res => res.json())
            .then(data => {setCities(data)})
            
            .catch(error => console.error('Error fetching cities:', error));
    }, []);

    return (
        <main>
            <h1>Explore Cities</h1>

            {/* Display each city */}
            {cities.map(city => (
                <CityCard key={city._id} city={city} />
            ))}
        </main>
    );
}

