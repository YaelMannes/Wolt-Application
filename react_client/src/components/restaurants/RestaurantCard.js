import { Link } from "react-router-dom";
import { delete_restaurant } from "../../services/restaurants_service";
import "./RestaurantCard.css";

// Renders a restaurant preview card.
function RestaurantCard({ restaurant, onDelete}) {

    // Check if user is loggedin
    const isLoggedIn = !!localStorage.getItem("token");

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
                <div className="restaurant-card-content">
                    <h3 className="restaurant-card-title">{restaurant.name}</h3>
                    <p className="restaurant-card-description">{restaurant.cuisine}</p>
                    <div className="restaurant-card-meta">
                        <span>{restaurant.address}</span>
                        <span>{restaurant.openingHours}</span>
                    </div>
                </div>
            </Link>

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