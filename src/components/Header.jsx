import { Link } from "react-router-dom";

export default function Header() {
    return (
        <header>
            <nav>
                <ul>
                    <li>
                        <Link to="/">Playground</Link>
                    </li>
                    <li>
                        <Link to="/complexity">Complejidad Algorítmica</Link>
                    </li>
                    <li>
                        <Link to="/algorithm">Algoritmo</Link>
                    </li>
                </ul>
            </nav>
        </header>
    )
}