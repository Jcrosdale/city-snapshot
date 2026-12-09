import { Link } from 'react-router-dom';

export default function Home() {
    return (
        <main className="home">
            <h1>CityFinder</h1>

            <img
                className="home-image"
                src="https://images.unsplash.com/photo-1519501025264-65ba15a82390"
                alt="City skyline"
            />

            <h2>Explore Today</h2>
            <p>Explore cities and organize your research all in one place.</p>

            <div className="home-buttons">
                <Link className="btn primary" to="/cities">
                    Explore Cities
                </Link>

                <Link className="btn secondary" to="/register">
                    Sign Up
                </Link>

                <Link className="btn secondary" to="/login">
                    Login
                </Link>
            </div>
        </main>
    );
}

