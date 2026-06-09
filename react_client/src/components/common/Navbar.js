import { Link } from "react-router-dom";
import "./Navbar.css";

// Renders the main navigation bar.
function Navbar({ user, on_logout, on_toggle_theme }) {
    const is_logged_in = Boolean(user);

    return (
        <nav className="navbar">
            <Link to="/" className="navbar-logo">
                WoltApp
            </Link>

            <div className="navbar-links">
                <Link to="/" className="navbar-link">Home</Link>

                {is_logged_in && (
                    <>
                        <Link to="/cart" className="navbar-link">Cart</Link>
                        <Link to="/orders" className="navbar-link">Orders</Link>
                        <Link to="/profile" className="navbar-link">Profile</Link>
                    </>
                )}

                {!is_logged_in && (
                    <>
                        <Link to="/login" className="navbar-link">Login</Link>
                        <Link to="/register" className="navbar-link">Register</Link>
                    </>
                )}

                <button className="theme-button" onClick={on_toggle_theme}>
                    Theme
                </button>
            </div>

            {is_logged_in && (
                <div className="navbar-user">
                    {user.image && (
                        <img
                            className="navbar-user-image"
                            src={user.image}
                            alt="User"
                        />
                    )}

                    <span>{user.display_name || user.username}</span>

                    <button className="logout-button" onClick={on_logout}>
                        Logout
                    </button>
                </div>
            )}
        </nav>
    );
}

export default Navbar;