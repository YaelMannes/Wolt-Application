import "./CartItem.css";

// Renders a single cart item row.
function CartItem({ item, on_increase, on_decrease, on_remove }) {
    return (
        <div className="cart-item">
            <div className="cart-item-info">
                <div className="cart-item-title">{item.name}</div>
                <div className="cart-item-price">₪{item.price.toFixed(2)}</div>
                <div className="cart-item-meta">
                    <span>Qty: {item.quantity}</span>
                    <span className="cart-item-subtotal">Subtotal: ₪{(item.price * item.quantity).toFixed(2)}</span>
                </div>
            </div>

            <div className="cart-item-actions">
                <button
                    className="quantity-button"
                    onClick={() => on_decrease(item.id)}
                    disabled={item.quantity <= 1}
                >
                    -
                </button>
                <span>{item.quantity}</span>
                <button className="quantity-button" onClick={() => on_increase(item.id)}>+</button>
                <button className="cart-item-remove" onClick={() => on_remove(item.id)}>Remove</button>
            </div>
        </div>
    );
}

export default CartItem;
