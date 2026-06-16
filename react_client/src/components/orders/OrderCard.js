// Renders a previous order card.
function OrderCard({ order }) {
    const items_list = order.products || order.items || order.order_items || [];
    
    const final_total = order.total_price || order.totalPrice || order.total || 0;

    const display_date = order.date || order.createdAt || order.created_at || "";
    const formatted_date = display_date ? new Date(display_date).toLocaleDateString() : "";

    return (
        <div className="order-card">
            <div className="order-header">
                <div className="order-title">Order #{order.id}</div>
                {formatted_date && <div className="order-date">{formatted_date}</div>}
            </div>

            {items_list.length > 0 && (
                <div className="order-items">
                    {items_list.map((item, index) => (
                        <div key={index} className="order-item-row">
                            <span>
                                {item.productName || item.product_name || item.name || `Product #${item.productId || item.product_id}`}
                            </span>
                            <span>x{item.quantity}</span>
                        </div>
                    ))}
                </div>
            )}

            <div className="order-total">
                Total: ₪{Number(final_total).toFixed(2)}
            </div>
        </div>
    );
}

export default OrderCard;
