import { Link } from 'react-router-dom';

export default function Home() {
    return (
        <main>
            <h1>CityFinder</h1>

            <Link to="/api/cities">Explore Cities</Link>
            <Link to="/register">Sign Up</Link>
            <Link to="/login">Log In</Link>
        </main>
    );
}

