import { useState } from "react";

import Button from "../common/Button";
import Input from "../common/Input";

// Renders a form for creating or editing restaurant information.
function RestaurantForm({ initial_restaurant = {}, on_submit }) {
    const [name, set_name] = useState(initial_restaurant.name || "");
    const [cuisine, set_cuisine] = useState(initial_restaurant.cuisine || "");
    const [address, set_address] = useState(initial_restaurant.address || "");
    const [openingHours, set_openingHours] = useState(initial_restaurant.openingHours || "");
    const [error, set_error] = useState("");

    function handle_submit(event) {
        event.preventDefault();

       if (!name || !cuisine || !address || !openingHours) {
            set_error("All fields are required!");
            return;
        }

        on_submit({ name, cuisine, address, openingHours });
    }

    return (
        <form onSubmit={handle_submit} className="restaurant-form">
            <Input label="Restaurant Name" value={name} on_change={(e) => set_name(e.target.value)} />
            <Input label="Cuisine" value={cuisine} on_change={(e) => set_cuisine(e.target.value)} />
            <Input label="Address" value={address} on_change={(e) => set_address(e.target.value)} />
            <Input label="Opening Hours" value={openingHours} on_change={(e) => set_openingHours(e.target.value)} />

            {error && <p className="error-text">{error}</p>}

            <Button type="submit">Save restaurant</Button>
        </form>
    );
}

export default RestaurantForm;
