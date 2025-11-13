const API = "https://pokeapi.co/api/v2";

export async function getPokemon(key) {
  try {
    const res = await fetch(
      `https://pokeapi.co/api/v2/pokemon/${encodeURIComponent(
        String(key).toLowerCase()
      )}`
    );

    if (!res.ok) {
      throw new Error("Pokémon no encontrado");
    }

    const data = await res.json();

    // Normaliza la información para mostrarla fácilmente
    return {
      id: data.id,
      name: data.name,
      sprite:
        data.sprites.other["official-artwork"].front_default ??
        data.sprites.front_default,
      types: data.types.map((t) => t.type.name),
      height: data.height,
      weight: data.weight,
    };
  } catch (error) {
    console.error("Error al obtener Pokémon:", error);
    throw error;
  }
}

export async function getPokemonDetail(key) {
  const res = await fetch(`${API}/pokemon/${encodeURIComponent(String(key).toLowerCase())}`);
  if (!res.ok) throw new Error("Pokémon no encontrado");
  const data = await res.json();

  // species para descripción/flavor text
  const spRes = await fetch(data.species.url);
  const spData = await spRes.json();
  const flavorEs =
    spData.flavor_text_entries?.find(e => e.language.name === "es")?.flavor_text
      ?.replace(/\f/g, " ")
      ?.replace(/\n/g, " ")
    ?? spData.flavor_text_entries?.find(e => e.language.name === "en")?.flavor_text
      ?.replace(/\f/g, " ")
      ?.replace(/\n/g, " ")
    ?? "";

  return {
    id: data.id,
    name: data.name,
    sprite: data.sprites?.other?.["official-artwork"]?.front_default ?? data.sprites?.front_default ?? null,
    sprites: {
      front_default: data.sprites?.front_default ?? null,
      back_default: data.sprites?.back_default ?? null,
      shiny: data.sprites?.front_shiny ?? null,
    },
    types: data.types?.map(t => t.type.name) ?? [],
    height: data.height,
    weight: data.weight,
    abilities: data.abilities?.map(a => a.ability.name) ?? [],
    stats: data.stats?.map(s => ({ name: s.stat.name, base: s.base_stat })) ?? [],
    flavor: flavorEs,
  };
}

// Obtiene una lista paginada de Pokémon (para scroll infinito o listados)
export async function listPokemon({ offset = 0, limit = 24 } = {}) {
  const API = "https://pokeapi.co/api/v2";
  
  try {
    // Llamada a la API con paginación
    const res = await fetch(`${API}/pokemon?offset=${offset}&limit=${limit}`);
    if (!res.ok) throw new Error("No se pudo cargar la lista");

    const data = await res.json();
    // data.results es un arreglo con objetos { name, url }

    return {
      count: data.count,     // total de Pokémon existentes
      next: data.next,       // URL de la siguiente página (si existe)
      results: data.results.map(({ name, url }) => {
        // Extrae el ID desde la URL, ejemplo: .../pokemon/25/
        const idMatch = url.match(/\/pokemon\/(\d+)\/?$/);
        const id = idMatch ? Number(idMatch[1]) : name;

        // Crea la URL de la imagen oficial desde GitHub
        const sprite = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png`;

        return { id, name, sprite };
      }),
    };
  } catch (error) {
    console.error("Error al listar Pokémon:", error);
    throw error;
  }
}

export function randomPokemonId(min = 1, max = 1010) {
  // Devuelve un entero entre min y max (ambos inclusive)
  return Math.floor(Math.random() * (max - min + 1)) + min;
}