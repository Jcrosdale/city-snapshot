import { useEffect, useState } from 'react';

export default function Cities() {
    const [cities, setCities] = useState([]);

    useEffect(() => {
        // Request data from backend
        fetch('https://localhost:4000/api/cities')
            .then(res => res.json())
            .then(data => {
                console.log('Cities received:', data)
                setCities(data)
            })
            
            .catch(error => console.error('Error fetching cities:', error));
    }, []);

    return (
        <main>
            <h1>Explore Cities</h1>

            {/* Display each city */}
            {cities.map(city => (
                <div key={city._id || city.id}>
                    <h2>{city.name}</h2>
                </div>
             ))}
        </main>
    );
}

