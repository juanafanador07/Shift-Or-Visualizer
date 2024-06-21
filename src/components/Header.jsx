import { Link } from "react-router-dom";

export default function Header() {
    const linkStyle = "hover:text-emerald-600 hover:underline hover:scale-105 underline-offset-8 decoration-2 transition";
    return (
        <header className="dark:bg-zinc-900 bg-slate-200 py-6">
            <nav className="w-11/12 mx-auto max-w-screen-2xl flex items-center justify-center sm:justify-end font-bold">
                <ul className="flex gap-4 sm:gap-14">
                    <li className={linkStyle}>
                        <Link to="/">Playground</Link>
                    </li>
                    <li className={linkStyle}>
                        <Link to="/algorithm">Algoritmo</Link>
                    </li>
                    <li className={linkStyle}>
                        <Link to="/complexity">Complejidad</Link>
                    </li>
                </ul>
            </nav>
        </header>
    )
}