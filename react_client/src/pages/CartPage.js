import { useEffect, useState } from "react";

import Button from "../components/common/Button";
import CartItem from "../components/orders/CartItem";
import { create_order } from "../services/orders_service";
import { load_cart, update_quantity, remove_from_cart, clear_cart } from "../services/cart_service";
import "./CartPage.css";

// Displays the shopping cart screen.
function CartPage() {
    const [cart_items, set_cart_items] = useState([]);
    const [error, set_error] = useState("");
    const [success, set_success] = useState("");

    useEffect(() => {
        set_cart_items(load_cart());
    }, []);

    function increase_quantity(item_id) {
        const item = cart_items.find((item) => item.id === item_id);
        if (!item) return;

        const next_items = update_quantity(item_id, item.quantity + 1);
        set_cart_items(next_items);
    }

    function decrease_quantity(item_id) {
        const item = cart_items.find((item) => item.id === item_id);
        if (!item || item.quantity <= 1) return;

        const next_items = update_quantity(item_id, item.quantity - 1);
        set_cart_items(next_items);
    }

    function remove_item(item_id) {
        const next_items = remove_from_cart(item_id);
        set_cart_items(next_items);
    }

    function calculate_total() {
        return cart_items.reduce((total, item) => total + item.price * item.quantity, 0);
    }

    function format_price(value) {
        return value.toLocaleString("he-IL", {
            style: "currency",
            currency: "ILS",
            minimumFractionDigits: 2,
        });
    }

    async function handle_checkout() {
        if (cart_items.length === 0) {
            set_error("Your cart is empty.");
            return;
        }

        try {
            await create_order({ items: cart_items, total_price: calculate_total() });
            set_success("Order placed successfully.");
            set_error("");
            clear_cart();
            set_cart_items([]);
        } catch (err) {
            set_error("Failed to place order.");
            set_success("");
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
                        <span>{format_price(calculate_total())}</span>
                    </div>
                    <Button full_width={true} on_click={handle_checkout} disabled={cart_items.length === 0}>
                        Checkout
                    </Button>
                </aside>
            </div>
        </main>
    );
}

export default CartPage;
