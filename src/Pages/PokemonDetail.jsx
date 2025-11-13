import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getPokemonDetail } from "../Services/pokeapi";

export default function PokemonDetail() {
    const { id } = useParams();
    const [pokemon, setPokemon] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        let active = true;
        (async () => {
            try {
                setError("");
                setLoading(true);
                const p = await getPokemonDetail(id);
            if (active) setPokemon(p);
            } catch (e) {
                setError(e.message);
            } finally {
                if (active) setLoading(false);
            }
        })();
        return () => { active = false; };
    }, [id]);

    if (loading) return <main><p>Cargando…</p></main>;
    if (error) return <main><p className="error">{error}</p></main>;
    if (!pokemon) return null;

    return (
        <main>
            <h1 style={{ textTransform: "capitalize" }}>
                #{pokemon.id} {pokemon.name}
            </h1>

            <section className="card" style={{ gridTemplateColumns: "220px 1fr" }}>
                <img src={pokemon.sprite} alt={pokemon.name} style={{ width: 220, height: 220, objectFit: "contain" }} />
                <div>
                    {pokemon.flavor && <p style={{ marginTop: 0 }}>{pokemon.flavor}</p>}
                    <p><strong>Tipos:</strong> {pokemon.types.join(", ")}</p>
                    <p><strong>Altura:</strong> {pokemon.height} | <strong>Peso:</strong> {pokemon.weight}</p>
                    <p><strong>Habilidades:</strong> {pokemon.abilities.join(", ")}</p>
                </div>
            </section>

            <section style={{ marginTop: "1rem" }}>
                <h3>Estadísticas base</h3>
                <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "grid", gap: ".4rem" }}>
                {pokemon.stats.map(s => (
                    <li key={s.name} style={{ display: "grid", gridTemplateColumns: "140px 1fr", alignItems: "center", gap: ".5rem" }}>
                        <span style={{ textTransform: "capitalize" }}>{s.name}</span>
                        <div style={{ background: "#eee", height: 8, borderRadius: 6 }}>
                        <div style={{
                            width: `${Math.min(100, (s.base / 150) * 100)}%`,
                            height: "100%",
                            borderRadius: 6
                        }} />
                        </div>
                        <span>{s.base}</span>
                    </li>
                ))}
                </ul>
            </section>

            <section style={{ marginTop: "1rem" }}>
                <h3>Sprites</h3>
                <div style={{ display: "flex", gap: "1rem", alignItems: "center", flexWrap: "wrap" }}>
                    {pokemon.sprites.front_default && <img src={pokemon.sprites.front_default} alt="Front" width={96} height={96} />}
                    {pokemon.sprites.back_default && <img src={pokemon.sprites.back_default} alt="Back" width={96} height={96} />}
                    {pokemon.sprites.shiny && <img src={pokemon.sprites.shiny} alt="Shiny" width={96} height={96} />}
                </div>
            </section>
        </main>
    );
}
