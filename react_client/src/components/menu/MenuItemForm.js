import { useState } from "react";

import Button from "../common/Button";
import Input from "../common/Input";

// Renders a form for creating or editing a menu item.
function MenuItemForm({ initial_item = {}, on_submit }) {
    const [name, set_name] = useState(initial_item.name || "");
    const [description, set_description] = useState(initial_item.description || "");
    const [price, set_price] = useState(initial_item.price || "");
    const [image, set_image] = useState(initial_item.image || "");
    const [error, set_error] = useState("");

    function handle_submit(event) {
        event.preventDefault();

        // TODO: Add menu item validation.
        on_submit({ name, description, price, image });
    }

    return (
        <form onSubmit={handle_submit}>
            <Input label="Product name" value={name} on_change={(e) => set_name(e.target.value)} />
            <Input label="Description" value={description} on_change={(e) => set_description(e.target.value)} />
            <Input label="Price" type="number" value={price} on_change={(e) => set_price(e.target.value)} />
            <Input label="Image URL" value={image} on_change={(e) => set_image(e.target.value)} />

            {error && <p className="error-text">{error}</p>}

            <Button type="submit">Save product</Button>
        </form>
    );
}

export default MenuItemForm;
