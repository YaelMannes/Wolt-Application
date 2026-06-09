import Button from "../common/Button";
import "./MenuItemCard.css";

// Renders a single menu item card.
function MenuItemCard({ item, on_add_to_cart }) {
    return (
        <div className="menu-item-card">
            <img className="menu-item-image" src={item.image} alt={item.name} />

            <div className="menu-item-content">
                <h3 className="menu-item-title">{item.name}</h3>
                <p className="menu-item-description">{item.description}</p>

                <div className="menu-item-footer">
                    <span className="menu-item-price">₪{item.price}</span>
                    <Button on_click={() => on_add_to_cart(item)}>Add</Button>
                </div>
            </div>
        </div>
    );
}

export default MenuItemCard;
