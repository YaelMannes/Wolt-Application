import { useEffect, useState } from "react";

import RestaurantForm from "../components/restaurants/RestaurantForm";
import RestaurantList from "../components/restaurants/RestaurantList";
import {
    create_restaurant,
    get_restaurants
} from "../services/restaurants_service";

// Displays restaurant management actions.
function RestaurantManagementPage() {
    const [restaurants, set_restaurants] = useState([]);
    const [error, set_error] = useState("");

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

    async function handle_create_restaurant(restaurant_data) {
        try {
            await create_restaurant(restaurant_data);
            await load_restaurants();
        } catch (err) {
            set_error("Failed to create restaurant.");
        }
    }

    return (
        <main className="page">
            <h1 className="page-title">Restaurant Management</h1>

            {error && <p className="error-text">{error}</p>}

            <RestaurantForm on_submit={handle_create_restaurant} />

            <h2 className="section-title">Existing Restaurants</h2>
            <RestaurantList restaurants={restaurants} />
        </main>
    );
}

export default RestaurantManagementPage;
