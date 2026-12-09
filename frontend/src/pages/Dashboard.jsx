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
}

