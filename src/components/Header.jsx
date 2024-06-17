import { Link } from "react-router-dom";

export default function Header() {
    return (
        <header class="bg-gray-800 p-4">
            <nav class="container mx-auto flex justify-between items-center">
                <ul class="flex space-x-6">
                    <li>
                        <Link to="/" class="text-white hover:text-orange-500 transition">Playground</Link>
                    </li>
                    <li>
                        <Link to="/complexity" class="text-white hover:text-orange-500 transition">Complejidad Algorítmica</Link>
                    </li>
                    <li>
                        <Link to="/algorithm" class="text-white hover:text-orange-500 transition">Algoritmo</Link>
                    </li>
                </ul>
            </nav>
        </header>
    )
}