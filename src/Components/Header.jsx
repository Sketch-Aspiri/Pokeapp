import { Link } from "react-router-dom";

export default function Header() {
    return (
        <header className="app-header">
            <h1 className="logo">
            <Link to="/" className="logo-link">PokeApp</Link>
            </h1>
            <nav>
                <Link to="/search">Buscador</Link>
                <a href="https://pokeapi.co/" target="_blank" rel="noreferrer">PokeAPI</a>
            </nav>
        </header>
    );
}
