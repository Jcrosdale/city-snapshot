import { useState, useContext } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

export default function Register() {

    // Storre registration form values
    const [username, setUsername] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');

    // Access shared authentication state
    const { setUser, setToken } = useContext(AuthContext);

    const navigate = useNavigate();

    // Submit registration credentials
    const handleRegister = async (e) => {
        e.preventDefault();
        setError('');

        try {
            const res = await fetch('https://city-snapshot-backend.onrender.com/api/cities/registration', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ username, email, password })
            });

            const data = await res.json();

            if (!res.ok) {
                throw new Error(data.message || 'Registration failed.');
            }

            // Save JWT and user info
            localStorage.setItem('token', data.token);
            setToken(data.token);
            setUser(data.user);

            // Navigate to dashboard after registration
            navigate('/dashboard')
        } catch (err) {
            setError(err.message);
        }
    };

    return (
        <div>
            <h1>Create a CityFinder Account</h1>

            <form onSubmit={handleRegister}>
                <label>Username</label>
                <input
                    type="text"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    required
                />

                <label>Email</label>
                <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                />

                <label>Password</label>
                <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    minLength={8}
                    required
                />

                {/* Registration error */}
                {error && <p>{error}</p>}

                <button type="submit">Register</button>
            </form>

            <p>Already have an account? <Link to="/login">Login</Link></p>
        </div>
    )

}