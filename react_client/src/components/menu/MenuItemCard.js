import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { delete_product } from "../../services/products_service";
import Button from "../common/Button";
import "./MenuItemCard.css";

function MenuItemCard({ item, on_add_to_cart, on_delete, isOwner, isRestaurantOpen }) {
    const navigate = useNavigate();

    // Retrieve user and login status from localStorage
    const user = JSON.parse(localStorage.getItem("user") || "{}");
    const isLoggedIn = !!localStorage.getItem("token");

    const checkIsFavorite = () => {
        const user = JSON.parse(localStorage.getItem("user") || "{}");
        return user.favoriteProducts?.includes(item.id) || false;
    };

    // Initialize state: Check if this product ID is in the user's favoriteProducts array
    const [isFavorite, setIsFavorite] = useState(
        user.favoriteProducts?.includes(item.id) || false
    );

    useEffect(() => {
        setIsFavorite(checkIsFavorite());
    }, [item.id]);

    const toggleFavorite = async (e) => {
        e.stopPropagation();
        
        if (!isLoggedIn) {
            alert("Please login to save favorites!");
            return;
        }

        // Get fresh user data from localStorage
        const currentUser = JSON.parse(localStorage.getItem("user") || "{}");
        let favorites = currentUser.favoriteProducts || [];

        // Logic to toggle favorite status
        if (isFavorite) {
            favorites = favorites.filter(id => id !== item.id);
        } else {
            favorites.push(item.id);
        }

        // Send updated favorites to the server
        try {
        const response = await fetch(`http://localhost:8080/api/users/${currentUser.id}/favorites`, {                method: 'PATCH',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ 
                    favoriteRestaurants: currentUser.favoriteRestaurants || [], 
                    favoriteProducts: favorites 
                })
            });

            if (response.ok) {
                const updatedUser = await response.json();
                
                // Update localStorage with the latest data from the server
                localStorage.setItem("user", JSON.stringify(updatedUser));
                
                // Update local state to reflect the change
                setIsFavorite(!isFavorite);
            } else {
                alert("Failed to sync favorites with server.");
            }
        } catch (err) {
            console.error("Error updating favorites:", err);
        }
    };

    const handleDelete = async (e) => {
        e.stopPropagation();
        if (window.confirm("Are you sure you want to delete this item?")) {
            try {
                await delete_product(item.restaurantId, item.id);
                if (on_delete) on_delete(item.id);
            } catch (err) {
                alert("Failed to delete product: " + err.message);
            }
        }
    };

    return (
        <div className={`menu-item-card ${!item.isAvailable ? 'is-unavailable' : ''}`}>
            <div className={`status-badge ${item.isAvailable ? "open" : "closed"}`}>
                {item.isAvailable ? "AVAILABLE" : "OUT OF STOCK"}
            </div>
            
            <div className="card-actions" onClick={(e) => e.stopPropagation()}>
                {/* Button triggers the async toggleFavorite function */}
                <button onClick={toggleFavorite} className="action-button">
                    {isFavorite ? "❤️" : "🤍"}
                </button>
                {isOwner && (
                    <>
                        <button 
                            onClick={() => navigate(`/restaurants/${item.restaurantId}/edit-product/${item.id}`)} 
                            className="action-button"
                        >
                            ⚙️
                        </button>
                        <button onClick={handleDelete} className="action-button">🗑️</button>
                    </>
                )}
            </div>

            <div className="card-content-wrapper">
                {item.imageUrl && <img className="menu-item-image" src={item.imageUrl} alt={item.name} />}
                
                <div className="menu-item-content">
                    <h3 className="menu-item-title">{item.name}</h3>

                    {item.category && (
                        <span className="category-badge">
                            {item.category}
                        </span>
                    )}
                    
                    {item.dietaryInfo && item.dietaryInfo.length > 0 && (
                        <div className="dietary-tags">
                            {item.dietaryInfo.map(info => (
                                <span key={info} className="dietary-tag">
                                    {info}
                                </span>
                            ))}
                        </div>
                    )}

                    <p className="menu-item-description">{item.description}</p>
                    <div className="menu-item-details">
                        <p className="menu-item-ingredients"><strong>Ingredients:</strong> {item.ingredients?.join(", ")}</p>
                        <span className="menu-item-calories">{item.calories} kcal | Prep: {item.preparationTime} min</span>
                    </div>
                    <div className="menu-item-footer">
                        <span className="menu-item-price">₪{item.price}</span>
                        {item.isAvailable && isLoggedIn && isRestaurantOpen &&(
                            <Button on_click={() => on_add_to_cart(item)}>Add</Button>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}

export default MenuItemCard;