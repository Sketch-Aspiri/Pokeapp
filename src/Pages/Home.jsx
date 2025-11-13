import { useEffect, useRef, useState } from "react";
import { getPokemon, listPokemon, randomPokemonId } from "../Services/pokeapi";
import PokemonCard from "../Components/PokemonCard";
import PokemonMiniCard from "../Components/PokemonMiniCard";

export default function Home() {
    const [randomPoke, setRandomPoke] = useState(null);
    const [list, setList] = useState([]);      // mini tarjetas acumuladas
    const [offset, setOffset] = useState(0);
    const [loadingList, setLoadingList] = useState(false);
    const [endReached, setEndReached] = useState(false);
    const sentinelRef = useRef(null);

  // Cargar Pokémon aleatorio
    useEffect(() => {
    let active = true;
    async function loadRandom() {
        try {
        // reintenta si toca id inválido
            for (let i = 0; i < 3; i++) {
                try {
                    const p = await getPokemon(randomPokemonId());
                    if (active) setRandomPoke(p);
                    break;
                } catch {
            // intenta otro id
                }
            }
        } catch (e) {
            console.error(e);
        }
    }
    loadRandom();
    return () => { active = false; };
    }, []);

  // Cargar una página de lista
    async function loadPage() {
        if (loadingList || endReached) return;
        setLoadingList(true);
        try {
            const page = await listPokemon({ offset, limit: 24 });
            setList(prev => [...prev, ...page.results]);
            if (!page.next) setEndReached(true);
            setOffset(prev => prev + 24);
        } catch (e) {
            console.error(e);
            setEndReached(true);
        } finally {
        setLoadingList(false);
        }
    }

 // --- IntersectionObserver para infinite scroll ---
    useEffect(() => {
        const node = sentinelRef.current;
        if (!node) return;
        const io = new IntersectionObserver(
            (entries) => {
                if (entries[0].isIntersecting) loadPage();
            },
            { rootMargin: "200px" } // empieza a cargar un poco antes
        );
        io.observe(node);
        return () => io.disconnect();
  }, [endReached, loadingList]); // deps mínimas para no recrear el observer constantemente

    return (
    <>
    <section className="hero">
        <h2 className="section-title">Pokémon aleatorio</h2>
        {!randomPoke ? <p>Cargando…</p> : <PokemonCard pokemon={randomPoke} />}
    </section>

    <section className="list-section">
        <h3 className="section-title">Explora</h3>
        <div className="mini-grid">
            {list.map(item => (
            <PokemonMiniCard key={item.id} {...item} />
            ))}
        </div>

        {/* Sentinela para infinite scroll */}
        <div ref={sentinelRef} style={{ height: 1 }} />
        {loadingList && <p className="muted">Cargando más…</p>}
        {endReached && <p className="muted">No hay más resultados.</p>}
    </section>
    </>
    );
}
