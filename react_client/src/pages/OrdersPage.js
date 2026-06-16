import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/common/Navbar";
import OrderCard from "../components/orders/OrderCard";
import { get_orders } from "../services/orders_service";
import { clear_cart } from "../services/cart_service";
import "./OrdersPage.css";

// Displays previous user orders.
function OrdersPage() {
    const navigate = useNavigate();
    const [orders, set_orders] = useState([]);
    const [error, set_error] = useState("");
    const [user, setUser] = useState(JSON.parse(localStorage.getItem("user") || "null"));

    useEffect(() => {
        load_orders();
    }, []);

    async function load_orders() {
        try {
            const data = await get_orders();
            set_orders(data);
        } catch (err) {
            set_error("Failed to load orders.");
        }
    }

    const handleLogout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        clear_cart();
        setUser(null);
        navigate("/login");
    };

    return (
        <>
            <Navbar user={user} on_logout={handleLogout} />
        <main className="page">
            <h1 className="page-title">Previous Orders</h1>

            {error && <p className="error-text">{error}</p>}
            {orders.length === 0 && <div className="empty-state">No previous orders found.</div>}

            {orders.map((order) => (
                <OrderCard key={order.id} order={order} />
            ))}
        </main>
        </>
    );
}

export default OrdersPage;
