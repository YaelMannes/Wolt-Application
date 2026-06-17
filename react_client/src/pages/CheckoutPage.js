import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Button from "../components/common/Button";
import { load_cart, clear_cart, DELIVERY_FEE } from "../services/cart_service";
import { useTheme } from "../theme/ThemeContext";

function CheckoutPage() {
    const navigate = useNavigate();
    const { theme, toggleTheme } = useTheme();
    const [cart_items, set_cart_items] = useState([]);
    const [error, set_error] = useState("");
    const [success, set_success] = useState("");
    const [id_number, set_id_number] = useState("");

    const [delivery_address, set_delivery_address] = useState("");
    const [notes, set_notes] = useState("");
    const [card_number, set_card_number] = useState("");
    const [expiry_month, set_expiry_month] = useState("");
    const [expiry_year, set_expiry_year] = useState("");
    const [card_cvv, set_card_cvv] = useState("");

    useEffect(() => {
        const items = load_cart();
        if (!items || items.length === 0) {
            navigate("/cart");
            return;
        }
        set_cart_items(items);
    }, [navigate]);

    function calculate_total() {
        const subtotal = cart_items.reduce((total, item) => total + item.price * item.quantity, 0);
        return subtotal + DELIVERY_FEE;
    }

    const months = Array.from({ length: 12 }, (_, i) => String(i + 1).padStart(2, "0"));
    const currentYear = new Date().getFullYear();
    const years = Array.from({ length: 10 }, (_, i) => String(currentYear + i));

    async function handle_submit_order(e) {
        e.preventDefault();

        if (!delivery_address.trim()) {
            set_error("Please enter a delivery address.");
            return;
        }

        if (id_number.length < 9) {
            set_error("Please enter a valid 9-digit ID number.");
            return;
        }

        if (!card_number || !expiry_month || !expiry_year || !card_cvv) {
            set_error("Please fill in all payment details.");
            return;
        }

        let target_restaurant_id = cart_items[0]?.restaurantId || cart_items[0]?.restaurant_id;

        if (!target_restaurant_id) {
            const stored_user = JSON.parse(localStorage.getItem("user") || "{}");
            target_restaurant_id = stored_user.restaurantId || stored_user.restaurant_id || localStorage.getItem("current_restaurant_id");
        }

        if (!target_restaurant_id) {
            set_error("Session error: Restaurant ID could not be verified. Please try re-adding items to your cart.");
            return;
        }

        const formatted_products = cart_items.map(item => ({
            productId: String(item.id),
            product_id: String(item.id),
            quantity: Number(item.quantity)
        }));

        const formatted_expiry = `${expiry_month}/${expiry_year.slice(-2)}`;

        const order_payload = {
            restaurantId: target_restaurant_id,
            restaurant_id: target_restaurant_id,
            products: formatted_products,
            deliveryAddress: delivery_address.trim(),
            delivery_address: delivery_address.trim(),
            notes: notes.trim() || "None"
        };

        console.log("Sending payload to server:", order_payload);

        try {
            const token = localStorage.getItem("token");

            const response = await fetch("http://localhost:8080/api/orders", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    ...(token && { "Authorization": `Bearer ${token}` })
                },
                body: JSON.stringify(order_payload)
            });

            if (response.ok) {
                set_success("Order placed successfully! Redirecting...");
                set_error("");
                clear_cart();
                
                setTimeout(() => {
                    navigate("/orders");
                }, 2000);
                return;
            }

            let error_message = "Server rejected the order";
            try {
                const data = await response.json();
                error_message = data.error || data.message || error_message;
            } catch (e) {
                try {
                    error_message = await response.text();
                } catch (textErr) {}
            }

            throw new Error(error_message);

        } catch (err) {
            set_error("Failed to place order: " + err.message);
            set_success("");
        }
    }

    return (
        <main className="page" style={{ maxWidth: "500px", margin: "0 auto", padding: "20px" }}>
            <h1 className="page-title">Checkout</h1>

            {error && <p className="error-text" style={{ color: "red", fontWeight: "bold" }}>{error}</p>}
            {success && <p className="success-text" style={{ color: "green", fontWeight: "bold" }}>{success}</p>}

            <form onSubmit={handle_submit_order} style={{ display: "flex", flexDirection: "column", gap: "16px", textAlign: "left" }}>
                
            <div className="register-top-actions">
                <Button 
                    type="button" 
                    variant="secondary" 
                    full_width={false}
                    variant="light-blue"
                    on_click={() => navigate("/cart")}
                >
                    ← Back to Cart
                </Button>

                <button
                    type="button"
                    className="theme-button"
                    onClick={toggleTheme}
                >
                    {theme === "dark" ? "Dark" : "Light"}
                </button>
            </div>


                <fieldset style={{ border: "1px solid #ccc", padding: "15px", borderRadius: "8px" }}>
                    <legend style={{ fontWeight: "bold", padding: "0 5px" }}>Delivery Details</legend>
                    <div style={{ display: "flex", flexDirection: "column", marginBottom: "10px" }}>
                        <label style={{ marginBottom: "4px", fontWeight: "bold" }}>Delivery Address <span style={{ color: "red" }}>*</span></label>
                        <input 
                            type="text" 
                            placeholder="Street, City, Apartment..." 
                            value={delivery_address}
                            onChange={(e) => set_delivery_address(e.target.value)}
                            style={{ padding: "8px", borderRadius: "4px", border: "1px solid #ccc" }}
                            required
                        />
                    </div>
                    <div style={{ display: "flex", flexDirection: "column" }}>
                        <label style={{ marginBottom: "4px", fontWeight: "bold" }}>Notes for Courier</label>
                        <input 
                            type="text" 
                            placeholder="Entrance code, floor, leave at door..." 
                            value={notes}
                            onChange={(e) => set_notes(e.target.value)}
                            style={{ padding: "8px", borderRadius: "4px", border: "1px solid #ccc" }}
                        />
                    </div>
                </fieldset>

                <fieldset style={{ border: "1px solid #ccc", padding: "15px", borderRadius: "8px" }}>
                    <legend style={{ fontWeight: "bold", padding: "0 5px" }}>Payment Method</legend>
                    <div style={{ display: "flex", flexDirection: "column", marginBottom: "10px" }}>
                        <label style={{ marginBottom: "4px", fontWeight: "bold" }}>ID Number (Cardholder) <span style={{ color: "red" }}>*</span></label>
                        <input 
                            type="text" 
                            placeholder="012345678" 
                            value={id_number}
                            onChange={(e) => {
                                const val = e.target.value.replace(/[^0-9]/g, "");
                                if (val.length <= 9) set_id_number(val);
                            }}
                            style={{ padding: "8px", borderRadius: "4px", border: "1px solid #ccc" }}
                            required
                        />
                    </div>
                    <div style={{ display: "flex", flexDirection: "column", marginBottom: "10px" }}>
                        <label style={{ marginBottom: "4px", fontWeight: "bold" }}>Card Number <span style={{ color: "red" }}>*</span></label>
                        <input 
                            type="text" 
                            placeholder="1234 5678 1234 5678" 
                            value={card_number}
                            onChange={(e) => {
                                let value = e.target.value.replace(/\D/g, "");
                                if (value.length > 16) value = value.slice(0, 16);
                                const parts = value.match(/.{1,4}/g);
                                const formatted = parts ? parts.join(" ") : "";
                                set_card_number(formatted);
                            }}
                            maxLength="19"
                            style={{ padding: "8px", borderRadius: "4px", border: "1px solid #ccc" }}
                            required
                        />
                    </div>
                    <div style={{ display: "flex", gap: "10px" }}>
                        
                        <div style={{ display: "flex", flexDirection: "column", flex: 1 }}>
                            <label style={{ marginBottom: "4px", fontWeight: "bold" }}>Expiry Date <span style={{ color: "red" }}>*</span></label>
                            <div style={{ display: "flex", gap: "8px" }}>
                                
                                <select 
                                    value={expiry_month} 
                                    onChange={(e) => set_expiry_month(e.target.value)}
                                    style={{ padding: "8px", borderRadius: "4px", border: "1px solid #ccc", flex: 1, backgroundColor: "white" }}
                                    required
                                >
                                    <option value="" disabled>MM</option>
                                    {months.map(m => <option key={m} value={m}>{m}</option>)}
                                </select>

                                <select 
                                    value={expiry_year} 
                                    onChange={(e) => set_expiry_year(e.target.value)}
                                    style={{ padding: "8px", borderRadius: "4px", border: "1px solid #ccc", flex: 1, backgroundColor: "white" }}
                                    required
                                >
                                    <option value="" disabled>YYYY</option>
                                    {years.map(y => <option key={y} value={y}>{y}</option>)}
                                </select>
                                
                            </div>
                        </div>

                        <div style={{ display: "flex", flexDirection: "column", flex: 1 }}>
                            <label style={{ marginBottom: "4px", fontWeight: "bold" }}>CVV <span style={{ color: "red" }}>*</span></label>
                            <input 
                                type="password" 
                                placeholder="123" 
                                maxLength="3"
                                value={card_cvv}
                                onChange={(e) => set_card_cvv(e.target.value)}
                                style={{ padding: "8px", borderRadius: "4px", border: "1px solid #ccc" }}
                                required
                            />
                        </div>
                    </div>
                </fieldset>

                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontWeight: "bold", fontSize: "18px", marginTop: "10px" }}>
                    <span>Total to Pay:</span>
                    <span>₪{calculate_total().toFixed(2)}</span>
                </div>

                <Button type="submit" full_width={false}>
                    Pay & Place Order
                </Button>
            </form>
        </main>
    );
}

export default CheckoutPage;