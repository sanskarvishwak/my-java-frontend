import { Link, useNavigate } from "react-router-dom";
import AuthService from "../services/auth.service";
import { useEffect, useState } from "react";

const Navbar = () => {
    const [currentUser, setCurrentUser] = useState(undefined);
    const [menuOpen, setMenuOpen] = useState(false);
    const navigate = useNavigate();

    useEffect(() => {
        const user = AuthService.getCurrentUser();
        if (user) setCurrentUser(user);
    }, []);

    const logOut = () => {
        AuthService.logout();
        setCurrentUser(undefined);
        setMenuOpen(false);
        navigate("/login");
    };

    const closeMenu = () => setMenuOpen(false);
    const linkClass = "block rounded px-3 py-2 text-white hover:bg-blue-700 transition";

    return (
        <nav className="relative z-40 bg-blue-600 text-white shadow-md">
            <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6">
                <Link to="/" onClick={closeMenu} className="shrink-0 text-xl font-bold">
                    PBL Hub
                </Link>

                <button
                    type="button"
                    aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
                    aria-expanded={menuOpen}
                    aria-controls="primary-navigation"
                    onClick={() => setMenuOpen((open) => !open)}
                    className="inline-flex items-center justify-center rounded-lg p-2 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-white md:hidden"
                >
                    {menuOpen ? (
                        <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" d="M6 6l12 12M18 6L6 18" /></svg>
                    ) : (
                        <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" d="M4 6h16M4 12h16M4 18h16" /></svg>
                    )}
                </button>

                <div id="primary-navigation" className={`${menuOpen ? "flex" : "hidden"} absolute left-0 right-0 top-full flex-col gap-1 bg-blue-600 px-4 pb-4 shadow-lg md:static md:flex md:flex-row md:items-center md:gap-2 md:bg-transparent md:p-0 md:shadow-none`}>
                    <Link to="/projects" onClick={closeMenu} className={linkClass}>Projects</Link>
                    <Link to="/calendar" onClick={closeMenu} className={linkClass}>Calendar</Link>
                    <Link to="/reports" onClick={closeMenu} className={linkClass}>Reports</Link>
                    {currentUser ? (
                        <>
                            <span className="px-3 py-2 font-semibold md:border-l md:border-blue-400">{currentUser.username}</span>
                            <Link to="/profile" onClick={closeMenu} className={linkClass}>Profile</Link>
                            <button onClick={logOut} className="rounded bg-red-500 px-4 py-2 text-left shadow transition hover:bg-red-600 md:ml-1">Logout</button>
                        </>
                    ) : (
                        <>
                            <Link to="/login" onClick={closeMenu} className={linkClass}>Login</Link>
                            <Link to="/register" onClick={closeMenu} className="block rounded bg-white px-4 py-2 font-medium text-blue-600 shadow transition hover:bg-gray-100">Sign Up</Link>
                        </>
                    )}
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
