import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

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
                <div key={city._id}>
                    <h2>{city.name}</h2>
                    {/* Making each city clickable */}
                    <Link to={`/cities/${city.id}`}>View Details</Link>
                </div>
             ))}
        </main>
    );
}

