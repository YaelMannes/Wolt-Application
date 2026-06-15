import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Button from "../components/common/Button";
import { load_cart, clear_cart } from "../services/cart_service";

function CheckoutPage() {
    const navigate = useNavigate();
    const [cart_items, set_cart_items] = useState([]);
    const [error, set_error] = useState("");
    const [success, set_success] = useState("");

    // שדות הטופס - נשתמש בפורמט אחיד עם קו תחתון בתוך הקומפוננטה
    const [delivery_address, set_delivery_address] = useState("");
    const [notes, set_notes] = useState("");
    const [card_number, set_card_number] = useState("");
    const [card_expiry, set_card_expiry] = useState("");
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
        return cart_items.reduce((total, item) => total + item.price * item.quantity, 0);
    }

    async function handle_submit_order(e) {
        e.preventDefault();

        if (!delivery_address.trim()) {
            set_error("Please enter a delivery address.");
            return;
        }

        if (!card_number || !card_expiry || !card_cvv) {
            set_error("Please fill in your payment details.");
            return;
        }

        // 1. חילוץ מזהה המסעדה (מוודאים שלא נקבל undefined בשום פורמט)
        let target_restaurant_id = cart_items[0]?.restaurantId || cart_items[0]?.restaurant_id;

        // 2. גיבוי דינמי: אם לא נמצא במוצר, נחפש בנתוני המשתמש השמורים או בזיכרון הדפדפן
        if (!target_restaurant_id) {
            const stored_user = JSON.parse(localStorage.getItem("user") || "{}");
            target_restaurant_id = stored_user.restaurantId || stored_user.restaurant_id || localStorage.getItem("current_restaurant_id");
        }

        // 3. הגנה אחרונה - אם השרת מצפה לסטרינג או למספר, נוודא שזה לא נשלח כ-undefined
        if (!target_restaurant_id) {
            set_error("Session error: Restaurant ID could not be verified. Please try re-adding items to your cart.");
            return;
        }

        // 2. מיפוי המוצרים למבנה חסין אש עבור השרת
        const formatted_products = cart_items.map(item => ({
            productId: String(item.id),
            product_id: String(item.id),
            quantity: Number(item.quantity)
        }));

        // 3. בניית אובייקט הבקשה המדויק - שולח את כל הואריאציות של השמות
        const order_payload = {
            restaurantId: target_restaurant_id,
            restaurant_id: target_restaurant_id,
            
            products: formatted_products,
            
            deliveryAddress: delivery_address.trim(),
            delivery_address: delivery_address.trim(),
            
            notes: notes.trim() || "None"
        };

        // הדפסה ל-Console שלך כדי שתוכלי לראות בדיוק מה יוצא מהדפדפן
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

            // 1. קודם כל בודקים אם השרת החזיר סטטוס של הצלחה (200/201)
            if (response.ok) {
                set_success("Order placed successfully! Redirecting...");
                set_error("");
                clear_cart();
                
                setTimeout(() => {
                    navigate("/orders");
                }, 2000);
                return; // יוצאים מהפונקציה, אין צורך לפרסר JSON
            }

            // 2. אם הגענו לכאן, השרת החזיר שגיאה (למשל 400/500) - רק אז ננסה לקרוא את ה-JSON
            let error_message = "Server rejected the order";
            try {
                const data = await response.json();
                error_message = data.error || data.message || error_message;
            } catch (e) {
                // אם גם השגיאה לא בפורמט JSON, נקרא אותה כטקסט פשוט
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
                
                {/* פרטי משלוח */}
                <fieldset style={{ border: "1px solid #ccc", padding: "15px", borderRadius: "8px" }}>
                    <legend style={{ fontWeight: "bold", padding: "0 5px" }}>Delivery Details</legend>
                    <div style={{ display: "flex", flexDirection: "column", marginBottom: "10px" }}>
                        <label style={{ marginBottom: "4px", fontWeight: "bold" }}>Delivery Address *</label>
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

                {/* פרטי תשלום */}
                <fieldset style={{ border: "1px solid #ccc", padding: "15px", borderRadius: "8px" }}>
                    <legend style={{ fontWeight: "bold", padding: "0 5px" }}>Payment Method</legend>
                    <div style={{ display: "flex", flexDirection: "column", marginBottom: "10px" }}>
                        <label style={{ marginBottom: "4px", fontWeight: "bold" }}>Card Number</label>
                        <input 
                            type="text" 
                            placeholder="1234 5678 1234 5678" 
                            value={card_number}
                            onChange={(e) => set_card_number(e.target.value)}
                            style={{ padding: "8px", borderRadius: "4px", border: "1px solid #ccc" }}
                            required
                        />
                    </div>
                    <div style={{ display: "flex", gap: "10px" }}>
                        <div style={{ display: "flex", flexDirection: "column", flex: 1 }}>
                            <label style={{ marginBottom: "4px", fontWeight: "bold" }}>Expiry Date</label>
                            <input 
                                type="text" 
                                placeholder="MM/YY" 
                                value={card_expiry}
                                onChange={(e) => set_card_expiry(e.target.value)}
                                style={{ padding: "8px", borderRadius: "4px", border: "1px solid #ccc" }}
                                required
                            />
                        </div>
                        <div style={{ display: "flex", flexDirection: "column", flex: 1 }}>
                            <label style={{ marginBottom: "4px", fontWeight: "bold" }}>CVV</label>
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

                <Button type="submit" full_width={true}>
                    Pay & Place Order
                </Button>
            </form>
        </main>
    );
}

export default CheckoutPage;