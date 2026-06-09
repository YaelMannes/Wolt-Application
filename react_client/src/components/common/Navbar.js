import { Link } from "react-router-dom";
import "./Navbar.css";

// Renders the main navigation bar.
function Navbar({ user, on_logout, on_toggle_theme }) {
    return (
        <nav className="navbar">
            <Link to="/" className="navbar-logo">WoltApp</Link>

            <div className="navbar-links">
                <Link to="/" className="navbar-link">Home</Link>
                <Link to="/orders" className="navbar-link">Orders</Link>
                <Link to="/cart" className="navbar-link">Cart</Link>
                <Link to="/profile" className="navbar-link">Profile</Link>

                <button className="theme-button" onClick={on_toggle_theme}>
                    Theme
                </button>
            </div>

            <div className="navbar-user">
                {user?.image && <img className="navbar-user-image" src={user.image} alt="User" />}
                {user?.display_name && <span>{user.display_name}</span>}
                {user && (
                    <button className="logout-button" onClick={on_logout}>
                        Logout
                    </button>
                )}
            </div>
        </nav>
    );
}

export default Navbar;
