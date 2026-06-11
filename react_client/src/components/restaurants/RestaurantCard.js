import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import { delete_restaurant } from "../../services/restaurants_service";
import "./RestaurantCard.css";

function RestaurantCard({ restaurant, onDelete }) {
    const isLoggedIn = !!localStorage.getItem("token");
    const navigate = useNavigate();
    const [isFavorite, setIsFavorite] = useState(false);

    // Calculate if the restaurant is currently open
    const checkIsOpen = (hours) => {
        if (!hours || !hours.includes(" - ")) return false;
        const [open, close] = hours.split(" - ");
        const now = new Date().toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" });
        return now >= open && now <= close;
    };

    const isOpen = checkIsOpen(restaurant.openingHours);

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

    const handleEdit = (e) => {
        e.preventDefault();
        navigate(`/edit-restaurant/${restaurant.id}`);
    };

    return (
        <div className="restaurant-card-wrapper">
            {/* Status badge: Shows Open/Closed status */}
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
                    
                    <div className="restaurant-rating">
                        {"★".repeat(restaurant.rating || 0)}
                        {"☆".repeat(5 - (restaurant.rating || 0))}
                    </div>

                    <div className="restaurant-tags">
                        {restaurant.categories?.map((cat, index) => (
                            <span key={index} className="tag">{cat}</span>
                        ))}
                    </div>

                    <div className="restaurant-card-meta">
                        <span>{restaurant.address}</span>
                        <span>{restaurant.openingHours}</span>
                    </div>
                </div>
            </Link>

            {/* Action buttons area */}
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