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
        
    }
}