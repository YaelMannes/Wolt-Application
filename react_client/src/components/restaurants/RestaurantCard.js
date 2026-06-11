import { Link } from "react-router-dom";
import { delete_restaurant } from "../../services/restaurants_service";
import "./RestaurantCard.css";

// Renders a restaurant preview card with full details and optional deletion
function RestaurantCard({ restaurant, onDelete }) {

    // Determine if the user is authenticated to show delete functionality
    const isLoggedIn = !!localStorage.getItem("token");

    // Handle restaurant deletion with a confirmation dialog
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

    return (
        <div className="restaurant-card-wrapper">
            <Link to={`/restaurants/${restaurant.id}`} className="restaurant-card">
            
                {/* Display restaurant image if available */}
                {restaurant.imageUrl && (
                    <img src={restaurant.imageUrl} alt={restaurant.name} className="restaurant-card-image" />
                )}
                
                <div className="restaurant-card-content">
                    <h3 className="restaurant-card-title">{restaurant.name}</h3>
                    <p className="restaurant-card-description">{restaurant.cuisine}</p>
                    
                    {/* Visual Rating: Displays filled stars based on rating, empty stars for remainder */}
                    <div className="restaurant-rating">
                        {"★".repeat(restaurant.rating || 0)}
                        {"☆".repeat(5 - (restaurant.rating || 0))}
                    </div>

                    {/* Displaying categories/dietary options as tags */}
                    <div className="restaurant-tags">
                        {restaurant.categories?.map((cat, index) => (
                            <span key={index} className="tag">{cat}</span>
                        ))}
                    </div>

                    {/* Address and opening hours */}
                    <div className="restaurant-card-meta">
                        <span>{restaurant.address}</span>
                        <span>{restaurant.openingHours}</span>
                    </div>
                </div>
            </Link>

            {/* Show delete button only if user is logged in */}
            {isLoggedIn && (
                <button 
                    onClick={handleDelete} 
                    className="delete-button" 
                    aria-label="Delete restaurant"
                >
                    🗑️
                </button>
            )}
        </div>
    );
}

export default RestaurantCard;