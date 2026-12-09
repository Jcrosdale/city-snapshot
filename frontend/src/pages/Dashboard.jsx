// Imports
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

export default function Dashboard() {
    // Store user's project
    const [projects, setProjects] = useState([]);

    // Store loading status
    const [loading, setLoading] = useState(true);

    // Store error message
    const [error, setError] = useState('');

    // Fetch projects
    useEffect(() => {
        fetch('http://localhost:4000/projects')
            .then(res => {
                if (!res.ok) {
                    throw new Error('Unable to load projects.');
                }
                return res.json();
            })
            .then(data => {
                setProjects(data);
            })
            .catch(err => {
                console.err('Error loading projects:', err);
                setError('Unable to load projects.')
            })
            .finally(() => {
                setLoading(false);
            });
    }, []);
}

