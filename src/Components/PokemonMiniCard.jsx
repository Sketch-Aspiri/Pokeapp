import { Link } from "react-router-dom";    

export default function PokemonMiniCard({ id, name, sprite }) {
    return (
    <Link
        to={`/pokemon/${id}`}
        target="_blank"
        rel="noopener noreferrer"
        className="mini-card"
        title={`Ver ${name} en detalle`}
        style={{ textDecoration: "none", color: "inherit" }}
    >
        <img src={sprite} alt={name} loading="lazy" />
        <span>#{id} {name}</span>
    </Link>
);
}
