import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import { delete_restaurant } from "../../services/restaurants_service";
import "./RestaurantCard.css";

// RestaurantCard: Displays restaurant details with status-based graying effect.
function RestaurantCard({ restaurant, onDelete }) {
    const user = JSON.parse(localStorage.getItem("user") || "{}");
    const isLoggedIn = !!localStorage.getItem("token");
    const navigate = useNavigate();
    const [isFavorite, setIsFavorite] = useState(
        user.favoriteRestaurants?.includes(restaurant.id) || false
    );

    // Calculate if the restaurant is currently open based on openingHours string
    const checkIsOpen = (hours) => {
    if (!hours || !hours.includes(" - ")) return false;
    
    const [openStr, closeStr] = hours.split(" - ");
    
    // Helper to convert "HH:MM" to minutes from start of day
    const toMinutes = (timeStr) => {
        const [h, m] = timeStr.split(":").map(Number);
        return h * 60 + m;
    };

    const now = new Date();
    const currentMinutes = now.getHours() * 60 + now.getMinutes();
    const openMinutes = toMinutes(openStr);
    const closeMinutes = toMinutes(closeStr);

    // Restaurant closes after midnight
    if (openMinutes > closeMinutes) {
        return currentMinutes >= openMinutes || currentMinutes <= closeMinutes;
    }
    
    // Standard hours
    return currentMinutes >= openMinutes && currentMinutes <= closeMinutes;
    };

    // Toggle favorite handler
    const toggleFavorite = (e) => {
        e.preventDefault();
        
        if (!isLoggedIn) {
            alert("Please login to save favorites!");
            return;
        }

        // Get fresh user data from localStorage
        const currentUser = JSON.parse(localStorage.getItem("user") || "{}");
        let favorites = currentUser.favoriteRestaurants || [];

        if (isFavorite) {

            // Remove from favorites
            favorites = favorites.filter(id => id !== restaurant.id);
        } else {

            // Add to favorites
            favorites.push(restaurant.id);
        }

        // Update the user object and save back to localStorage
        currentUser.favoriteRestaurants = favorites;
        localStorage.setItem("user", JSON.stringify(currentUser));

        // Update local state to toggle the heart icon
        setIsFavorite(!isFavorite);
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

    const isOwner = isLoggedIn && 
                    user.role === "restaurant_owner" && 
                    String(restaurant.ownerId) === String(user.id)

    return (

        // Apply 'is-closed' class if restaurant is not open
        <div className={`restaurant-card-wrapper ${!isOpen ? 'is-closed' : ''}`}>
            <Link to={`/restaurants/${restaurant.id}`} className="restaurant-card">
                
                {/* Status badge stays outside the grayscale wrapper */}
                <div className={`status-badge ${isOpen ? "open" : "closed"}`}>
                    {isOpen ? "OPEN" : "CLOSED"}
                </div>

                <div className="card-actions" onClick={(e) => e.preventDefault()}>
                    <button onClick={toggleFavorite} className="action-button">
                        {isFavorite ? "❤️" : "🤍"}
                    </button>
                    {isOwner && (
                        <>
                            <button onClick={handleEdit} className="action-button">⚙️</button>
                            <button onClick={handleDelete} className="action-button">🗑️</button>
                        </>
                    )}
                </div>

                {/* Content wrapper: Everything inside this div turns gray when closed */}
                <div className="card-content-wrapper">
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
                            <div className="meta-address">📍 {restaurant.address}</div>
                            <div className="meta-row">
                                {restaurant.phone && <span className="phone-text">📞 {restaurant.phone}</span>}
                                <span className="opening-hours">🕒 {restaurant.openingHours}</span>
                            </div>
                        </div>
                    </div>
                </div>
            </Link>
        </div>
    );
}

export default RestaurantCard;