import { useEffect, useState } from "react";
import { getPokemon } from "../Services/pokeapi";
import PokemonCard from "../Components/PokemonCard";

export default function Search() {
    const [pokemon, setPokemon] = useState(null);
    const [query, setQuery] = useState("pikachu");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    async function fetchPokemon(name) {
        try {
            setError("");
            setLoading(true);
            const p = await getPokemon(name);
            setPokemon(p);
        } catch (e) {
            setPokemon(null);
            setError(e.message);
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        fetchPokemon(query);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    const onSubmit = (e) => {
        e.preventDefault();
        if (query.trim()) fetchPokemon(query.trim());
    };

    return (
    <main>
        <h1>Buscador</h1>
        <form onSubmit={onSubmit}>
            <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Busca por nombre o ID (ej. pikachu, 25)"
            />
            <button type="submit">Buscar</button>
        </form>

        {loading && <p>Cargando…</p>}
        {error && <p className="error">{error}</p>}
        {pokemon && <PokemonCard pokemon={pokemon} />}
    </main>
    );
}
