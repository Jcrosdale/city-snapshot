import { Link } from 'react-router-dom';

export default function ProjectCard({ project, onDelete }) {
    return (
        <section>
            <h2>{project.title}</h2>
            <p>{project.description}</p>

            <Link to={`/projects/${project._id}`}>
                View Project
            </Link>

            <button
                type="button"
                onClick={() => onDelete(project._id)}
            >
                Delete Project
            </button>

        </section>
    )
}