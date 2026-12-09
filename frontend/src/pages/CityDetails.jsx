// Import
import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';

export default function CityDetails() {
    // Access params from URL
    const { cityId } = useParams();
    // Store selected city's info
    const [city, setCity] = useState(null);

    // Fetch selected city
    useEffect(() => {

        // GET request for city
        fetch(`http://localhost:4000/api/cities/${cityId}`)
            .then(res => {
                // Check if request was successful
                if (!res.ok) {
                    throw new Error('City not found.')
                }

                // Convert response to JSON
                return res.json()
            })
                
            // Return city object in state
            .then(data => {setCity(data)})
            // Display error
            .catch(err => {console.err('Error fetching city:', err)})

    }, [cityId]);

    // Loading message
    if (!city) {
        return <p>Loading city...</p>;
    }

    // Display after load
    return (
        <main>
            <h1>{city.name}</h1>
        </main>
    );
}

