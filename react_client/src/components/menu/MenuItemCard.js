import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { delete_product } from "../../services/products_service";
import Button from "../common/Button";
import "./MenuItemCard.css";

// MenuItemCard: Displays product details with conditional styling and dietary tags.
function MenuItemCard({ item, on_add_to_cart, on_delete }) {
    const isLoggedIn = !!localStorage.getItem("token");
    const [isFavorite, setIsFavorite] = useState(false);
    const navigate = useNavigate();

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
            {/* Status badge remains unaffected by the grayscale filter */}
            <div className={`status-badge ${item.isAvailable ? "open" : "closed"}`}>
                {item.isAvailable ? "AVAILABLE" : "OUT OF STOCK"}
            </div>
            
            <div className="card-actions" onClick={(e) => e.stopPropagation()}>
                <button onClick={() => setIsFavorite(!isFavorite)} className="action-button">
                    {isFavorite ? "❤️" : "🤍"}
                </button>
                {isLoggedIn && (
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
                    
                    {/* Display dietary info as small tags */}
                    {item.dietaryInfo && item.dietaryInfo.length > 0 && (
                        <div className="dietary-tags" style={{ display: 'flex', gap: '5px', marginBottom: '8px' }}>
                            {item.dietaryInfo.map(info => (
                                <span key={info} className="dietary-tag" style={{ fontSize: '10px', background: '#e0e0e0', padding: '2px 6px', borderRadius: '10px' }}>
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
                        {item.isAvailable && <Button on_click={() => on_add_to_cart(item)}>Add</Button>}
                    </div>
                </div>
            </div>
        </div>
    );
}

export default MenuItemCard;