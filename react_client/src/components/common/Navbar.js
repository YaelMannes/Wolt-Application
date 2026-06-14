import { useState } from "react";
import { Link } from "react-router-dom";
import "./Navbar.css";
import { useTheme } from "../../theme/ThemeContext";

// Renders the main navigation bar.
function Navbar({ user, on_logout, on_toggle_theme }) {
    const is_logged_in = Boolean(user);
    const { theme, toggleTheme } = useTheme();
    const [showLogoutModal, setShowLogoutModal] = useState(false);
    
    return (
        <nav className="navbar">
            <Link to="/" className="navbar-logo">
                Wolt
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

                <button
                    className="theme-button"
                    onClick={() => {
                        if (on_toggle_theme) on_toggle_theme();
                        toggleTheme();
                    }}
                >
                    {theme === "dark" ? "Dark" : "Light"}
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

                    <button className="logout-button" onClick={() => setShowLogoutModal(true)}>
                        Logout
                    </button>
                </div>
            )}
            {showLogoutModal && (
    <div className="logout-modal-overlay">
        <div className="logout-modal">
            <h3>Log out?</h3>
            <p>Are you sure you want to log out?</p>

            <div className="logout-modal-actions">
                <button
                    className="modal-cancel-button"
                    onClick={() => setShowLogoutModal(false)}
                >
                    Cancel
                </button>

                <button
                    className="modal-logout-button"
                    onClick={on_logout}
                >
                    Logout
                </button>
            </div>
        </div>
    </div>
)}
        </nav>
    );
}

export default Navbar;