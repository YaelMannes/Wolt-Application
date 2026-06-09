import { useState } from "react";

import Button from "../components/common/Button";
import CartItem from "../components/orders/CartItem";
import { create_order } from "../services/orders_service";
import "./CartPage.css";

// Displays the shopping cart screen.
function CartPage() {
    const [cart_items, set_cart_items] = useState([]);
    const [error, set_error] = useState("");
    const [success, set_success] = useState("");

    function increase_quantity(item_id) {
        // TODO: Increase item quantity.
    }

    function decrease_quantity(item_id) {
        // TODO: Decrease item quantity.
    }

    function remove_item(item_id) {
        // TODO: Remove item from cart.
    }

    function calculate_total() {
        return cart_items.reduce((total, item) => total + item.price * item.quantity, 0);
    }

    async function handle_checkout() {
        // TODO: Match order body to your server.
        try {
            await create_order({ items: cart_items, total_price: calculate_total() });
            set_success("Order placed successfully.");
            set_cart_items([]);
        } catch (err) {
            set_error("Failed to place order.");
        }
    }

    return (
        <main className="page">
            <h1 className="page-title">Shopping Cart</h1>

            {error && <p className="error-text">{error}</p>}
            {success && <p className="success-text">{success}</p>}

            <div className="cart-layout">
                <section>
                    {cart_items.length === 0 && <div className="empty-state">Your cart is empty.</div>}

                    {cart_items.map((item) => (
                        <CartItem
                            key={item.id}
                            item={item}
                            on_increase={increase_quantity}
                            on_decrease={decrease_quantity}
                            on_remove={remove_item}
                        />
                    ))}
                </section>

                <aside className="cart-summary">
                    <h2 className="cart-summary-title">Order Summary</h2>
                    <div className="cart-summary-total">
                        <span>Total</span>
                        <span>₪{calculate_total()}</span>
                    </div>
                    <Button full_width={true} on_click={handle_checkout}>Checkout</Button>
                </aside>
            </div>
        </main>
    );
}

export default CartPage;
