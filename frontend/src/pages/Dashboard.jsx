// Imports
import { useEffect, useState, useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

export default function Dashboard() {
    // Access user JWT
    const { token, logout } = useContext(AuthContext);
    const navigate = useNavigate();

    // Store user's project
    const [projects, setProjects] = useState([]);

    // Store loading status
    const [loading, setLoading] = useState(true);

    // Store error message
    const [error, setError] = useState('');

    // Store new task
    const [newTitle, setNewTitle] = useState('');
    const [newDescription, setNewDescription] = useState('');

    // Headers for authentication requests
    const getHeaders = () => ({
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`
    });

    // Handle expired or invalid authentication
    const handleAuthError = () => {
        logout();
        navigate('/login')
    };

    const handleCreateProject = async(e) => {
        e.preventDefault();
        setError('')

        try {
            const res = await fetch(`https://city-snapshot-backend.onrender.com/api/cities/projects`,
                {
                    method: 'POST',
                    headers: getHeaders(),
                    body: JSON.stringify({
                        title: newTitle,
                        description: newDescription
                    })

            });

            if (res.status === 401) {
                handleAuthError();
                return
            }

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
            setError(err.message);
        }
    }

    // Delete handler
    const handleDeleteProject = async (projectId) => {
        try {
            const res = await fetch(`https://city-snapshot-backend.onrender.com/api/cities/projects/${projectId}`,
                { method: 'DELETE',
                    headers: getHeaders()
                 }
            );

            if (res.status === 401) {
                handleAuthError();
                return
            }

            if (!res.ok) {
                throw new Error('Unable to delete project.');
            }

            setProjects(previousProjects => previousProjects.filter(project => project._id !== projectId))
        } catch (err) {
            setError(err.message)
        }
    }
    // Fetch projects
    useEffect(() => {
        const fetchProjects = async () => {
            try {
                if (!token) {
                    navigate('/login');
                    return;
                }
                
                const res = await fetch('https://city-snapshot-backend.onrender.com/api/cities/projects', {
                    headers: getHeaders()
                });

                if (res.status === 401) {
                    handleAuthError();
                    return
                }
                if (!res.ok) {
                    throw new Error('Unable to load projects.');
                }
                const data = await res.json()
                setProjects(data);
            }catch(err) {
                setError(err.message)
            } finally {
                setLoading(false);
            }
            };
         fetchProjects();
    }, [token]);

    return (
        <main>
            <h1>Dashboard</h1>
            <button
                type="button"
                onClick={() => {
                    logout();
                    navigate('/login')
                }}
            >Logout</button>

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

            {!loading && projects.map(project => (
                <section key={project._id}>
                    <h2>{project.title}</h2>
                    <p>{project.description}</p>
                    <Link to ={`/projects/${project._id}`}>
                        View Project
                    </Link>

                <button
                    type="button"
                    onClick={() => handleDeleteProject(project._id)}>
                    Delete Project
                </button>
                </section>
            ))}
        </main>
    )
}

