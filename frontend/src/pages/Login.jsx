import { useState, useContext } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

export default function Login() {
    // Storre login form values
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');

    // Access shared authentication state
    const { setUser, setToken } = useContext(AuthContext);

    const navigate = useNavigate();

    // Submit login credentials
    const handleLogin = async (e) => {
        e.preventDefault();
        setError('');

        try {
            const res = await fetch('https://city-snapshot-backend.onrender.com/api/cities/login', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ email, password })
            });

            const data = await res.json();

            if (!res.ok) {
                throw new Error(data.message || 'Login failed.');
            }

            // Save JWT and user info
            localStorage.setItem('token', data.token);
            setToken(data.token);
            setUser(data.user);

            // Navigate to dashboard after login
            navigate('/dashboard')
        } catch (err) {
            setError(err.message);
        }
    };

    return (
        <div>
            <h1>Login to CityFinder</h1>

            <form onSubmit={handleLogin}>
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
                    required
                />

                {/* Login error */}
                {error && <p>{error}</p>}

                <button type="submit">Login</button>
            </form>

            <p>Register for a new account <Link to="/register">Register</Link></p>
        </div>
    )

}