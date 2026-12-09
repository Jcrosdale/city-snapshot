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

    const handleCreateProject = async(e) => {
        e.preventDefault();

        try {
            const res = await fetch(`http://localhost:4000/projects`,
                {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify({
                        title: newTitle,
                        description: newDescription
                    })

            });
            if (!res.ok) {
                throw new Error('Unable to create project.');
            }

            const createdProject = await res.json();

            // Add new task to displayed task list
            setProjects(previousProjects => [...previousProjects, createdProject]);

            // Clear input
            setNewTitle('');
            setNewDescription('');
        } catch (err) {
            console.error('Error creating projects:', err)
            setError(err.message);
        }
    }

    // Delete handler
    const handleDeleteProject = async (projectId) => {
        try {
            const res = await fetch(`http://localhost:4000/projects/${projectId}`,
                { method: 'DELETE' }
            );

            if (!res.ok) {
                throw new Error('Unable to delete project.');
            }

            setProjects(previousProjects => previousProjects.filter(project => project._id !== projectId))
        } catch (err) {
            console.error('Error deleting project:', err);
            setError(err.message)
        }
    }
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

            <h2>Create a New Project</h2>

            {/* Form to add a new task */}
            <form onSubmit={handleCreateProject}>
                <input
                    type="text"
                    placeholder="Project title"
                    value={newTitle}
                    onChange={(e) => setNewTitle(e.target.value)}
                    required
                />
                <textarea
                placeholder="Project description"
                value={newDescription}
                onChange={(e) => setNewDescription(e.target.value)}
                required
                />

                <button type="submit">Create Project</button>
            </form>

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

            <button
                type="button"
                onClick={() => handleDeleteProject(project._id)}>
                Delete Project
            </button>
        </main>
    )
}

