import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import RestaurantList from "../components/restaurants/RestaurantList";
import Button from "../components/common/Button";
import { get_restaurants } from "../services/restaurants_service";

// Displays restaurant management actions.
function RestaurantManagementPage() {
    const [restaurants, set_restaurants] = useState([]);
    const [error, set_error] = useState("");
    const navigate = useNavigate();

    useEffect(() => {
        load_restaurants();
    }, []);

    async function load_restaurants() {
        try {
            const data = await get_restaurants();
            set_restaurants(data);
        } catch (err) {
            set_error("Failed to load restaurants.");
        }
    }

    return (
        <main className="page">
            <h1 className="page-title">Restaurant Management</h1>

            {error && <p className="error-text">{error}</p>}

            {/* Button for create new restaurant*/}
            <div style={{ marginBottom: "20px" }}>
                <Button onClick={() => navigate("/add-restaurant")}>
                    + Add New Restaurant
                </Button>
            </div>

            <h2 className="section-title">Existing Restaurants</h2>
            <RestaurantList restaurants={restaurants} />
        </main>
    );
}

export default RestaurantManagementPage;
