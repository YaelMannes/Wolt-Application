import { useState } from "react";

import Button from "../common/Button";
import Input from "../common/Input";

// Renders a form for creating or editing restaurant information.
function RestaurantForm({ initial_restaurant = {}, on_submit }) {
    const [name, set_name] = useState(initial_restaurant.name || "");
    const [description, set_description] = useState(initial_restaurant.description || "");
    const [category, set_category] = useState(initial_restaurant.category || "");
    const [image, set_image] = useState(initial_restaurant.image || "");
    const [error, set_error] = useState("");

    function handle_submit(event) {
        event.preventDefault();

        // TODO: Add restaurant validation.
        on_submit({ name, description, category, image });
    }

    return (
        <form onSubmit={handle_submit}>
            <Input label="Restaurant name" value={name} on_change={(e) => set_name(e.target.value)} />
            <Input label="Description" value={description} on_change={(e) => set_description(e.target.value)} />
            <Input label="Category" value={category} on_change={(e) => set_category(e.target.value)} />
            <Input label="Image URL" value={image} on_change={(e) => set_image(e.target.value)} />

            {error && <p className="error-text">{error}</p>}

            <Button type="submit">Save restaurant</Button>
        </form>
    );
}

export default RestaurantForm;
