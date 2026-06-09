// Renders a previous order card.
function OrderCard({ order }) {
    return (
        <div className="order-card">
            <div className="order-header">
                <div className="order-title">Order #{order.id}</div>
                <div className="order-date">{order.date}</div>
            </div>

            <div className="order-items">
                {/* TODO: Render order items according to your server response. */}
            </div>

            <div className="order-total">Total: ₪{order.total_price}</div>
        </div>
    );
}

export default OrderCard;
