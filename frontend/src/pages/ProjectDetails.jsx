// Imports
import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';

export default function ProjectDetails() {
    // Access params
    const { projectId } = useParams();

    // Store project info
    const [project, setProject] = useState(null);

    // Store city info
    const [city, setCity] = useState([]);

    // Error message
    const [error, setError] = useState('');

    // Fetch selected project
    useEffect(() => {

        // GET request for project
        fetch(`http://localhost:4000/projects/${projectId}`)
            .then(res => {
                // Check if request was successful
                if (!res.ok) {
                    throw new Error('Project not found.')
                }

                // Convert response to JSON
                return res.json()
            })

            // Return project object in state
            .then(data => {setProject(data)})

            // Display error
            .catch(err => {
                console.err('Error fetching project', err)
                setError('Unable to load project.')
            })
    }, [projectId]);

    // Fetch cities
    useEffect(() => {
        fetch('http://localhost:4000/api/cities')
            .then(res => res.json())
            .then(data => setCity(data))
            .catch(err => console.error('Error finding cities.', err))
    }, []);

    if (error) {
        return <p>{error}</p>;
    }

    // Loading message
    if (!project) {
        return <p>Loading project...</p>;
    }

    // Display
    return (
        <main>
            <h1>{project.title}</h1>
            <p>{project.description}</p>
            <h2>Saved Cities</h2>
            {project.savedCities.map(cityId => {
                // Find ID of city who matches saved ID
                const city = city.find(city => city.id === cityId);

                return (
                    <p key={cityId}>
                        {city ? `${city.name}, ${city.state}` : cityId}
                    </p>
                )
            })}
        </main>
    )
}

