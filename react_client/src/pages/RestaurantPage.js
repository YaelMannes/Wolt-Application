import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

import MenuList from "../components/menu/MenuList";
import { get_restaurant_by_id } from "../services/restaurants_service";
import { get_products_by_restaurant } from "../services/products_service";
import "./RestaurantPage.css";

// Displays a selected restaurant and its menu.
function RestaurantPage() {
    const { id } = useParams();
    const [restaurant, set_restaurant] = useState(null);
    const [menu_items, set_menu_items] = useState([]);
    const [error, set_error] = useState("");

    useEffect(() => {
        load_restaurant_data();
    }, [id]);

    async function load_restaurant_data() {
        try {
            const restaurant_data = await get_restaurant_by_id(id);
            const products_data = await get_products_by_restaurant(id);

            set_restaurant(restaurant_data);
            set_menu_items(products_data);
        } catch (err) {
            set_error("Failed to load restaurant.");
        }
    }

    function handle_add_to_cart(item) {
        // TODO: Move cart state to context/global state if needed.
    }

    if (error) {
        return <div className="page error-text">{error}</div>;
    }

    if (!restaurant) {
        return <div className="page">Loading restaurant...</div>;
    }

    return (
        <main className="page">
            <section className="restaurant-header">
                <img className="restaurant-header-image" src={restaurant.image} alt={restaurant.name} />

                <div className="restaurant-header-content">
                    <h1 className="restaurant-title">{restaurant.name}</h1>
                    <p className="restaurant-description">{restaurant.description}</p>
                </div>
            </section>

            <h2 className="section-title">Menu</h2>
            <MenuList items={menu_items} on_add_to_cart={handle_add_to_cart} />
        </main>
    );
}

export default RestaurantPage;
