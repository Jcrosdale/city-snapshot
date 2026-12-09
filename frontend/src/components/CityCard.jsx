import { Link } from 'react-router-dom';

export default function CityCard({ city }) {
    return (
        <div>
            <h2>{city.name}</h2>
            <Link to={`/cities/${city.id}`}>
                View Details
            </Link>
        </div>
    );
}