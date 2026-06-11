import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import { delete_restaurant } from "../../services/restaurants_service";
import "./RestaurantCard.css";

function RestaurantCard({ restaurant, onDelete }) {
    const isLoggedIn = !!localStorage.getItem("token");
    const navigate = useNavigate();
    const [isFavorite, setIsFavorite] = useState(false);

    // Function to calculate if the restaurant is currently open based on hours string
    const checkIsOpen = (hours) => {
        if (!hours || !hours.includes(" - ")) return false;
        const [open, close] = hours.split(" - ");
        const now = new Date().toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" });
        return now >= open && now <= close;
    };

    const isOpen = checkIsOpen(restaurant.openingHours);

    // Handle restaurant deletion with confirmation
    const handleDelete = async (e) => {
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
        e.preventDefault();
        navigate(`/edit-restaurant/${restaurant.id}`);
    };

    return (
        <div className="restaurant-card-wrapper">
            {/* Status badge: Displays OPEN or CLOSED status */}
            <div className={`status-badge ${isOpen ? "open" : "closed"}`}>
                {isOpen ? "OPEN" : "CLOSED"}
            </div>

            <Link to={`/restaurants/${restaurant.id}`} className="restaurant-card">
                {restaurant.imageUrl && (
                    <img src={restaurant.imageUrl} alt={restaurant.name} className="restaurant-card-image" />
                )}
                
                <div className="restaurant-card-content">
                    <h3 className="restaurant-card-title">{restaurant.name}</h3>
                    <p className="restaurant-card-description">{restaurant.cuisine}</p>
                    
                    {/* Rating display (Stars) */}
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

                    {/* Meta information: Address, Phone, and Hours */}
                    <div className="restaurant-card-meta">
                        {/* Address on its own line */}
                        <div className="meta-address">
                            <span>📍 {restaurant.address}</span>
                        </div>
                        
                        {/* Phone and Hours on the second line */}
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

            {/* Action buttons (Favorites, Edit, Delete) */}
            <div className="card-actions">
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
        </div>
    );
}

export default RestaurantCard;