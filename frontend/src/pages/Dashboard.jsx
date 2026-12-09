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

    // Store new task
    const [newTitle, setNewTitle] = useState('');
    const [newDescription, setNewDescription] = useState('');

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
                console.error('Error loading projects:', err);
                setError('Unable to load projects.')
            })
            .finally(() => {
                setLoading(false);
            });
    }, []);

    return (
        <main>
            <h1>Dashboard</h1>

            {/* Loading message */}
            {loading && <p>Loading projects...</p>}

            {/* Error message */}
            {error && <p>{error}</p>}

            {/* Project display */}
            {!loading && !error && projects.length === 0 && (
                <p>No projects have been created yet.</p>
            )}

            {!loading && !error && projects.map(project => (
                <section key={project._id}>
                    <h2>{project.title}</h2>
                    <p>{project.description}</p>
                    <Link to ={`/projects/${project._id}`}>
                        View Project
                    </Link>
                </section>
            ))}
        </main>
    )
}

