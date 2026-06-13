import { Link, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import { delete_restaurant } from "../../services/restaurants_service";
import { calculateDistance } from "../../utils/distanceUtils";
import "./RestaurantCard.css";

// RestaurantCard: Displays restaurant details with status-based graying effect.
function RestaurantCard({ restaurant, userLocation, onDelete }) {
    const user = JSON.parse(localStorage.getItem("user") || "{}");
    const isLoggedIn = !!localStorage.getItem("token");
    const navigate = useNavigate();

    // Calculate the distance between restaurant to user
    const distance = userLocation && restaurant.geolocation 
        ? calculateDistance(userLocation, restaurant.geolocation) 
        : null;
    
    // Helper to check if restaurant is in user's favorites
    const checkIsFavorite = () => {
        const currentUser = JSON.parse(localStorage.getItem("user") || "{}");
        return currentUser.favoriteRestaurants?.includes(restaurant.id) || false;
    };

    const [isFavorite, setIsFavorite] = useState(checkIsFavorite);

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
    
    useEffect(() => {
        setIsFavorite(checkIsFavorite());
    }, [restaurant.id]);

    // Toggle favorite handler
    const toggleFavorite = async (e) => {
        e.preventDefault();
        
        if (!isLoggedIn) {
            alert("Please login to save favorites!");
            return;
        }

        const currentUser = JSON.parse(localStorage.getItem("user") || "{}");
        let favorites = currentUser.favoriteRestaurants || [];

        if (isFavorite) {
            // Remove from favorites
            favorites = favorites.filter(id => id !== restaurant.id);
        } else {
            // Add to favorites
            favorites.push(restaurant.id);
        }

        try {
            // Update the server via PATCH
            const response = await fetch(`http://localhost:8080/api/users/${currentUser.id}/favorites`, {
                method: 'PATCH',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ 
                    favoriteRestaurants: favorites,
                    favoriteProducts: currentUser.favoriteProducts || [] 
                })
            });

            if (response.ok) {
                const updatedUser = await response.json();
                // Update the user object and save back to localStorage
                localStorage.setItem("user", JSON.stringify(updatedUser));
                setIsFavorite(!isFavorite);
            }
        } catch (err) {
            console.error("Error updating favorites:", err);
            alert("Failed to update favorites.");
        }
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
                        <span className="cuisine-badge" style={{ marginBottom: '10px' }}>
                            {restaurant.cuisine}
                        </span>                        
                        <div className="restaurant-rating">
                            {"★".repeat(restaurant.rating || 0)}
                            {"☆".repeat(5 - (restaurant.rating || 0))}
                        </div>

                        <div className="restaurant-tags">
                            {restaurant.categories?.map((cat, index) => (
                                <span key={index} className="category1-badge">
                                    {cat}
                                </span>
                            ))}
                        </div>

                        <div className="restaurant-card-meta">
                            <div className="meta-address">📍 {restaurant.address}</div>
                            {distance && (
                                <div className="meta-distance">🏃 {distance} km away</div>
                            )}
                            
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