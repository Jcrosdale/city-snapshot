// Imports
import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';

export default function ProjectDetails() {
    // Access params
    const { projectId } = useParams();

    // Store project info
    const [project, setProject] = useState(null);

    // Store city info
    const [cities, setCities] = useState([]);

    // Store Task info
    const [tasks, setTasks] = useState([]);

    // Store title of a new task
    const [newTaskTitle, setNewTaskTitle] = useState('');

    // Error message
    const [error, setError] = useState('');

    // Edit
    const [isEditing, setIsEditing] = useState(false);
    const [editTitle, setEditTitle] = useState('');
    const [editDescription, setEditDescription] = useState('');

    // Create a new task
    const handleAddTask = async(e) => {
        e.preventDefault();

        try {
            const res = await fetch(`http://localhost:4000/projects/${projectId}/tasks`,
                {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify({
                        title: newTaskTitle
                    })

            });
            if (!res.ok) {
                throw new Error('Unable to create task.');
            }

            const createdTask = await res.json();

            // Add new task to displayed task list
            setTasks(previousTasks => [...previousTasks, createdTask]);

            // Clear input
            setNewTaskTitle('');
        } catch (err) {
            console.error('Error creating task:', err)
        }
    }

    // Handler for status
    const handleTaskStatus = async (taskId, status) => {
        const endpoint = status === 'Done' ? 'done' : 'in-progress';

        try {
            const res = await fetch(`http://localhost:4000/tasks/${taskId}/${endpoint}`,
                { method: 'PUT'}
            );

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
            const res = await fetch(`http://localhost:4000/tasks/${taskId}`,
                { method: 'DELETE' }
            );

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
            const res = await fetch(`http://localhost:4000/projects/${projectId}`,
                {
                    method: 'PUT',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify({
                        title: editTitle,
                        description: editDescription
                    })
                }
            );

            if (!res.ok) {
                throw new Error('Unable to update project.');
            }

            const updatedProject = await res.json();

            setProject(updatedProject);
            setIsEditing(false);
        } catch (err) {
            console.error('Error updating project:', err);
            setError(err.message);
        }
    }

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
            //.then(data => {setProject(data)})
            .then(data => {
                console.log('Project received:', data);
                setProject(data);
                })

            // Display error
            .catch(err => {
                console.error('Error fetching project', err)
                setError('Unable to load project.')
            })
    }, [projectId]);

    // Fetch cities
    useEffect(() => {
        fetch('http://localhost:4000/api/cities')
            .then(res => res.json())
            .then(data => setCities(data))
            .catch(err => console.error('Error finding cities.', err))
    }, []);

    // Fetch tasks from project
    useEffect(() => {
        fetch(`http://localhost:4000/projects/${projectId}/tasks`)
            .then (res => {
                if (!res.ok) {
                    throw new Error ('Task not found.')
                }

                return res.json()
            })
            .then(data => {
                console.log('Task received:', data);
                setTasks(data)
            })
            // Display error
            .catch(err => {
                console.error('Error fetching tasks', err)
                setError('Unable to load tasks.')
            })
    }, [projectId]);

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
            {project.savedCities.map(cityId => {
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

                <button type="submit">Add Task</button>
            </form>
            {tasks.length === 0 ? (
                <p>No tasks have been added yet.</p>
            ) : (
                tasks.map(task => (
                    <section key={task._id}>
                        <h3>{task.title}</h3>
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

