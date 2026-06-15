import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import "./Navbar.css";
import { useTheme } from "../../theme/ThemeContext";
import { load_cart, clear_cart } from "../../services/cart_service";

// Renders the main navigation bar.
function Navbar({ user, on_logout, on_toggle_theme }) {
    const is_logged_in = Boolean(user);
    const { theme, toggleTheme } = useTheme();
    const [showLogoutModal, setShowLogoutModal] = useState(false);

    const [cart_count, set_cart_count] = useState(0);

    const update_badge = () => {
        const cart = load_cart() || [];
        const total = cart.reduce((sum, item) => sum + item.quantity, 0);
        set_cart_count(total);
    };

    // האזנה לאירוע הוספת מוצר לסל
    useEffect(() => {
        update_badge(); // עדכון ראשוני בטעינה

        window.addEventListener("cartUpdated", update_badge);
        return () => window.removeEventListener("cartUpdated", update_badge);
    }, []);

    return (
        <nav className="navbar">
            <Link to="/" className="navbar-logo">
                Wolt
            </Link>

            <div className="navbar-links">
                <Link to="/" className="navbar-link">Home</Link>

                {is_logged_in && (
                    <>
                        <Link to="/cart" className="navbar-link" style={{ position: "relative" }}>
                            Cart
                            {cart_count > 0 && (
                                <span style={{
                                    position: "absolute", top: "-5px", right: "-10px",
                                    backgroundColor: "red", color: "white", borderRadius: "50%",
                                    padding: "2px 6px", fontSize: "10px"
                                }}>
                                    {cart_count}
                                </span>
                            )}
                        </Link>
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
                    onClick={() => {
                        clear_cart();
                        on_logout();
                        setShowLogoutModal(false);
                    }}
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