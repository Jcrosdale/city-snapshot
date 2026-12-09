// Imports
import { useEffect, useState, useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

export default function ProjectDetails() {
    // Access params
    const { projectId } = useParams();
    const { token, logout } = useContext(AuthContext)
    const navigate = useNavigate();

    // Store project info
    const [project, setProject] = useState(null);

    // Store city info
    const [cities, setCities] = useState([]);

    // Store Task info
    const [tasks, setTasks] = useState([]);

    // Store title of a new task
    const [newTaskTitle, setNewTaskTitle] = useState('');
    const [newTaskDescription, setNewTaskDescription] = useState('');

    // Edit
    const [isEditing, setIsEditing] = useState(false);
    const [editTitle, setEditTitle] = useState('');
    const [editDescription, setEditDescription] = useState('');

    // Error message
    const [error, setError] = useState('');

    // JWT for API requests
    const getHeaders = () => ({
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`
    });

    // Handle invalid or expired authenticaiton
    const handleAuthError = () => {
        logout();
        navigate('/login');
    };

    // Create a new task
    const handleAddTask = async (e) => {
        e.preventDefault();

        try {
            const res = await fetch(`https://city-snapshot-backend.onrender.com/projects/${projectId}/tasks`,
                {
                    method: 'POST',
                    headers: getHeaders(),
                    body: JSON.stringify({
                        title: newTaskTitle,
                        description: newTaskDescription
                    })

                });

            if (res.status === 401) {
                handleAuthError()
                return
            }

            if (!res.ok) {
                throw new Error('Unable to create task.');
            }

            const createdTask = await res.json();

            // Add new task to displayed task list
            setTasks(previousTasks => [...previousTasks, createdTask]);

            // Clear input
            setNewTaskTitle('');
            setNewTaskDescription('');
        } catch (err) {
            setError(err.message)
        }
    }

    // Handler for status
    const handleTaskStatus = async (taskId, status) => {
        const endpoint = status === 'Done' ? 'done' : 'in-progress';

        try {
            const res = await fetch(`https://city-snapshot-backend.onrender.com/tasks/${taskId}/${endpoint}`,
                {
                    method: 'PUT',
                    headers: getHeaders()
                }
            );

            if (res.status === 401) {
                handleAuthError();
                return;
            }

            if (!res.ok) {
                throw new Error('Unable to update task status.');
            }

            const updatedTask = await res.json();

            setTasks(previousTasks => previousTasks.map(task =>
                task._id === taskId ? updatedTask : task
            ));
        } catch (err) {
            console.error('Error updating task status:', err)
            setError(err.message);
        }
    }

    // Delete handler
    const handleDeleteTask = async (taskId) => {
        try {
            const res = await fetch(`https://city-snapshot-backend.onrender.com/tasks/${taskId}`,
                {
                    method: 'DELETE',
                    headers: getHeaders()
                }
            );

            if (res.status === 401) {
                handleAuthError();
                return;
            }

            if (!res.ok) {
                throw new Error('Unable to delete task.');
            }

            setTasks(previousTasks => previousTasks.filter(task => task._id !== taskId))
        } catch (err) {
            console.error('Error deleting task:', err);
            setError(err.message)
        }
    }

    // Update handler
    const handleUpdateProject = async (e) => {
        e.preventDefault();

        try {
            const res = await fetch(`https://city-snapshot-backend.onrender.com/projects/${projectId}`,
                {
                    method: 'PUT',
                    headers: getHeaders(),
                    body: JSON.stringify({
                        title: editTitle,
                        description: editDescription
                    })
                }
            );

            if (res.status === 401) {
                handleAuthError();
                return;
            }

            if (!res.ok) {
                throw new Error('Unable to update project.');
            }

            const updatedProject = await res.json();

            setProject(updatedProject);
            setIsEditing(false);
        } catch (err) {
            setError(err.message);
        }
    }

    // Fetch selected project
    useEffect(() => {
        const fetchProject = async () => {
            try {
                // Redirect users who are not logged in
                if (!token) {
                    navigate('/login');
                    return;
                }

                // Request the project using the JWT
                const res = await fetch(
                    `https://city-snapshot-backend.onrender.com/projects/${projectId}`,
                    { headers: getHeaders() }
                );

                // Handle invalid authentication
                if (res.status === 401) {
                    handleAuthError();
                    return;
                }

                if (!res.ok) {
                    throw new Error('Project not found.');
                }

                const data = await res.json();
                setProject(data);

            } catch (err) {
                console.error('Error fetching project:', err);
                setError(err.message);
            }
        };
        fetchProject()
    }, [projectId, token]);

    // Fetch cities
    useEffect(() => {
        fetch('https://city-snapshot-backend.onrender.com/api/cities')
            .then(res => {
                if (!res.ok) {
                    throw new Error('Unable to load cities.');
                }
                return res.json();
            })
            .then(data => setCities(data))
            .catch(err => console.error('Error finding cities:', err));
    }, []);

    // Fetch tasks from project
    useEffect(() => {
        const fetchTasks = async () => {
            try {
                if (!token) return;

                const res = await fetch(
                    `https://city-snapshot-backend.onrender.com/projects/${projectId}/tasks`,
                    { headers: getHeaders() }
                );

                if (res.status === 401) {
                    handleAuthError();
                    return;
                }

                if (!res.ok) {
                    throw new Error('Unable to load tasks.');
                }

                const data = await res.json();
                setTasks(data);

            } catch (err) {
                console.error('Error fetching tasks:', err);
                setError(err.message);
            }
        };

        fetchTasks();
    }, [projectId, token]);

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
            {isEditing ? (
                <form onSubmit={handleUpdateProject}>
                    <input
                        type="text"
                        value={editTitle}
                        onChange={(e) => setEditTitle(e.target.value)}
                        required
                    />

                    <textarea
                        value={editDescription}
                        onChange={(e) => setEditDescription(e.target.value)}
                        required
                    />

                    <button type="submit">Save Changes</button>

                    <button
                        type="button"
                        onClick={() => setIsEditing(false)}>Cancel</button>
                </form>
            ) : (
                <>
                    <h1>{project.title}</h1>
                    <p>{project.description}</p>

                    <button
                        type="button"
                        onClick={() => {
                            setEditTitle(project.title);
                            setEditDescription(project.description);
                            setIsEditing(true);
                        }}
                    >
                        Edit Project
                    </button>
                </>
            )}
            <h2>Saved Cities</h2>
            {(project.savedCities || []).map(cityId => {
                // Find ID of city who matches saved ID
                const matchingCity = cities.find(item => item.id === cityId);

                return (
                    <p key={cityId}>
                        {matchingCity ? `${matchingCity.name}, ${matchingCity.state}` : cityId}
                    </p>
                )
            })}
            {/* Tasks */}
            <h2>Tasks</h2>
            {/* Form to add a new task */}
            <form onSubmit={handleAddTask}>
                <input
                    type="text"
                    placeholder="Enter a new research task"
                    value={newTaskTitle}
                    onChange={(e) => setNewTaskTitle(e.target.value)}
                />

                <textarea
                    placeholder="Task description"
                    value={newTaskDescription}
                    onChange={(e) => setNewTaskDescription(e.target.value)}
                />

                <button type="submit">Add Task</button>
            </form>
            {tasks.length === 0 ? (
                <p>No tasks have been added yet.</p>
            ) : (
                tasks.map(task => (
                    <section key={task._id}>
                        <h3>{task.title}</h3>
                        <p>{task.description}</p>
                        <p>Status: {task.status}</p>

                        <button
                            type="button"
                            onClick={() => handleTaskStatus(task._id, 'In Progress')}
                        >Start</button>

                        <button
                            type="button"
                            onClick={() => handleTaskStatus(task._id, 'Done')}
                        > Mark Done
                        </button>

                        <button
                            type="button"
                            onClick={() => handleDeleteTask(task._id)}>
                            Delete
                        </button>
                    </section>
                ))
            )

            }
        </main>
    )
}

