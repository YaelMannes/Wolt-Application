import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import { delete_restaurant } from "../../services/restaurants_service";
import "./RestaurantCard.css";

function RestaurantCard({ restaurant, onDelete }) {
    const isLoggedIn = !!localStorage.getItem("token");
    const navigate = useNavigate();
    const [isFavorite, setIsFavorite] = useState(false);

    // Calculate if the restaurant is currently open based on openingHours string
    const checkIsOpen = (hours) => {
        if (!hours || !hours.includes(" - ")) return false;
        const [open, close] = hours.split(" - ");
        const now = new Date().toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" });
        return now >= open && now <= close;
    };

    const isOpen = checkIsOpen(restaurant.openingHours);

    // Handle restaurant deletion with confirmation
    const handleDelete = async (e) => {

        // Prevents navigating to the restaurant page when clicking delete
        e.preventDefault();
        if (window.confirm("Are you sure you want to delete this restaurant?")) {
            try {
                await delete_restaurant(restaurant.id);
                if (onDelete) onDelete(restaurant.id);
            } catch (err) {
                alert("Failed to delete restaurant: " + err.message);
            }
        }
    };

    // Navigate to the edit page for the specific restaurant
    const handleEdit = (e) => {

        // Prevents navigating to the restaurant page when clicking edit
        e.preventDefault();
        navigate(`/edit-restaurant/${restaurant.id}`);
    };

    return (
        <div className="restaurant-card-wrapper">
            <Link to={`/restaurants/${restaurant.id}`} className="restaurant-card">
                
                {/* Status badge: Positioned absolute within the .restaurant-card */}
                <div className={`status-badge ${isOpen ? "open" : "closed"}`}>
                    {isOpen ? "OPEN" : "CLOSED"}
                </div>

                {/* Action buttons: e.preventDefault ensures clicking these doesn't trigger Link navigation */}
                <div className="card-actions" onClick={(e) => e.preventDefault()}>
                    <button onClick={() => setIsFavorite(!isFavorite)} className="action-button" aria-label="Favorite">
                        {isFavorite ? "❤️" : "🤍"}
                    </button>
                    {isLoggedIn && (
                        <>
                            <button onClick={handleEdit} className="action-button" aria-label="Edit">⚙️</button>
                            <button onClick={handleDelete} className="action-button" aria-label="Delete">🗑️</button>
                        </>
                    )}
                </div>

                {/* Restaurant image */}
                {restaurant.imageUrl && (
                    <img src={restaurant.imageUrl} alt={restaurant.name} className="restaurant-card-image" />
                )}
                
                <div className="restaurant-card-content">
                    <h3 className="restaurant-card-title">{restaurant.name}</h3>
                    <p className="restaurant-card-description">{restaurant.cuisine}</p>
                    
                    {/* Rating display - Stars */}
                    <div className="restaurant-rating">
                        {"★".repeat(restaurant.rating || 0)}
                        {"☆".repeat(5 - (restaurant.rating || 0))}
                    </div>

                    {/* Categories section */}
                    <div className="restaurant-tags">
                        {restaurant.categories?.map((cat, index) => (
                            <span key={index} className="tag">{cat}</span>
                        ))}
                    </div>

                    {/* Address, Phone, and Hours */}
                    <div className="restaurant-card-meta">
                        <div className="meta-address">
                            <span>📍 {restaurant.address}</span>
                        </div>
                        
                        <div className="meta-row">
                            {restaurant.phone && (
                                <span className="phone-text">
                                    📞 {restaurant.phone}
                                </span>
                            )}
                            <span className="opening-hours">🕒 {restaurant.openingHours}</span>
                        </div>
                    </div>
                </div>
            </Link>
        </div>
    );
}

export default RestaurantCard;