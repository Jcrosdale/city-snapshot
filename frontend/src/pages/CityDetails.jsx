// Import
import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';

export default function CityDetails() {
    // Access params from URL
    const { cityId } = useParams();
    // Store selected city's info
    const [city, setCity] = useState(null);
    // Error message
    const [error, setError] = useState('');

    // Fetch selected city
    useEffect(() => {

        // GET request for city
        fetch(`https://city-snapshot-backend.onrender.com/api/cities/${cityId}`)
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
            .catch(err => {
                console.error('Error fetching city:', err)
                setError('Unable to load information.')
            })

    }, [cityId]);

    if (error) {
        return <p>{error}</p>;
    }
    // Loading message
    if (!city) {
        return <p>Loading city...</p>;
    }

    // Display after load
    return (
        <main>
            {/* Overview */}
            <section>
                <h1>{city.name}, {city.state}</h1>
                <h2>City Overview</h2>
                <p>Population: {city.population.toLocaleString()}</p>
            </section>

            {/* Housing */}
            <section>
                <h2>Housing</h2>
                <p>
                    Average Monthly Rent: ${city.housing.averageRent.toLocaleString()}
                </p>
                <p>
                    Median Home Price: ${city.housing.medianHome.toLocaleString()}
                </p>
            </section>

            {/* Employment */}
            <section>
                <h2>Employment</h2>
                <p>Employment Rate: {city.employment.rate}</p>
                <p>
                    Median Income: ${city.employment.medianIncome.toLocaleString()}
                </p>
            </section>
            
        </main>
    );
}

