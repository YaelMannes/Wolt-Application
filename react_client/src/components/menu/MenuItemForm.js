import { useState } from "react";

import Button from "../common/Button";
import Input from "../common/Input";

// Renders a form for creating or editing a menu item.
function MenuItemForm({ initial_item = {}, on_submit }) {
    const [name, set_name] = useState(initial_item.name || "");
    const [description, set_description] = useState(initial_item.description || "");
    const [price, set_price] = useState(initial_item.price || "");
    const [calories, set_calories] = useState(initial_item.calories || "");
    const [ingredients, set_ingredients] = useState(initial_item.ingredients?.join(", ") || "");
    const [category, set_category] = useState(initial_item.category || "");
    const [preparationTime, set_preparationTime] = useState(initial_item.preparationTime || "");
    const [imageUrl, set_imageUrl] = useState(initial_item.imageUrl || "");
    const [isAvailable, set_isAvailable] = useState(initial_item.isAvailable ?? true);
    const [error, set_error] = useState("");

    function handle_submit(event) {
        event.preventDefault();

        const ingredientsArray = ingredients.split(",").map(i => i.trim());

        on_submit({ 
            name, 
            description, 
            price: Number(price), 
            calories: Number(calories), 
            ingredients: ingredientsArray,
            category,
            preparationTime: Number(preparationTime),
            imageUrl,
            isAvailable
        });
    }

    return (
        <form onSubmit={handle_submit}>
            <Input label="Product name" value={name} on_change={(e) => set_name(e.target.value)} />
            <Input label="Description" value={description} on_change={(e) => set_description(e.target.value)} />
            <Input label="Price" type="number" value={price} on_change={(e) => set_price(e.target.value)} />
            <Input label="Calories" type="number" value={calories} on_change={(e) => set_calories(e.target.value)} />
            <Input label="Ingredients (comma separated)" value={ingredients} on_change={(e) => set_ingredients(e.target.value)} />
            <Input label="Category" value={category} on_change={(e) => set_category(e.target.value)} />
            <Input label="Preparation Time (min)" type="number" value={preparationTime} on_change={(e) => set_preparationTime(e.target.value)} />
            <Input label="Image URL" value={imageUrl} on_change={(e) => set_imageUrl(e.target.value)} />
            
            <label>
                <input 
                    type="checkbox" 
                    checked={isAvailable} 
                    onChange={(e) => set_isAvailable(e.target.checked)} 
                />
                Available
            </label>
            
            {error && <p className="error-text">{error}</p>}

            <Button type="submit">Save product</Button>
        </form>
    );
}

export default MenuItemForm;
