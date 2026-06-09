import { Link } from "react-router-dom";
import "./RestaurantCard.css";

// Renders a restaurant preview card.
function RestaurantCard({ restaurant }) {
    return (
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
    );
}

export default RestaurantCard;