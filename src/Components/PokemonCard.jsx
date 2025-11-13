import { Link } from "react-router-dom";

export default function PokemonCard({ pokemon }) {
    if (!pokemon) return null;
    return (
        <article className="card">
            <Link
                to={`/pokemon/${pokemon.id}`}
                target="_blank"
                rel="noopener noreferrer"
                style={{ display: "contents" }}   // hace que no añada un contenedor extra
                title="Ver detalle en nueva pestaña"
            >
                <img src={pokemon.sprite} alt={pokemon.name} />
                <div>
                    <h2>#{pokemon.id} {pokemon.name}</h2>
                    <p><strong>Tipos:</strong> {pokemon.types.join(", ")}</p>
                    <p><strong>Altura:</strong> {pokemon.height} | <strong>Peso:</strong> {pokemon.weight}</p>
                </div>
            </Link>
        </article>
    );
}
