// Imports
import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';

export default function ProjectDetails() {
    // Access params
    const { projectId } = useParams();

    // Store project info
    const [project, setProject] = useState(null);

    // Error message
    const [error, setError] = useState('');

    // Fetch selected project
    useEffect(() => {

        // GET request for project
        fetch(`http://localhost:5173/projects/${projectId}`)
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
}

