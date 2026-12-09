import { Link } from 'react-router-dom';

export default function Navbar() {
    return (
        <nav>
            <Link to="/" className="logo">CityFinder</Link>
            
            <Link to="/">Home</Link>
            {' | '}
            <Link to="/cities">Explore Cities</Link>
            {' | '}
            <Link to="/dashboard">Dashboard</Link>
            {' | '}
            <Link to="/login">Login</Link>
            {' | '}
            <Link to="/register">Register</Link>
        </nav>
    );
}