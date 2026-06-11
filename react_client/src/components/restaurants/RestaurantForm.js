import { useState } from "react";

import Button from "../common/Button";
import Input from "../common/Input";

// Renders a form for creating or editing restaurant information.
function RestaurantForm({ initial_restaurant = {}, on_submit }) {
    const [name, set_name] = useState(initial_restaurant.name || "");
    const [cuisine, set_cuisine] = useState(initial_restaurant.cuisine || "");
    const [address, set_address] = useState(initial_restaurant.address || "");
    const [openingHours, set_openingHours] = useState(initial_restaurant.openingHours || "");
    const [imageUrl, set_imageUrl] = useState(initial_restaurant.imageUrl || "");
    const [categories, set_categories] = useState(initial_restaurant.categories?.join(", ") || "");
    const [rating, set_rating] = useState(initial_restaurant.rating || 5);
    const [lat, set_lat] = useState(initial_restaurant.geolocation?.lat || "");
    const [lng, set_lng] = useState(initial_restaurant.geolocation?.lng || "");
    const [error, set_error] = useState("");

    function handle_submit(event) {
        event.preventDefault();

       if (!name || !cuisine || !address || !openingHours) {
            set_error("All fields are required!");
            return;
        }

        on_submit({ 
            name, 
            cuisine, 
            address, 
            openingHours, 
            imageUrl, 
            categories: categories.split(",").map(c => c.trim()), 
            rating: Number(rating),
            geolocation: { lat: parseFloat(lat), lng: parseFloat(lng) }
        });
    }

    return (
            <form onSubmit={handle_submit} className="restaurant-form">
                <Input label="Restaurant Name" value={name} on_change={(e) => set_name(e.target.value)} />
                <Input label="Cuisine" value={cuisine} on_change={(e) => set_cuisine(e.target.value)} />
                <Input label="Address" value={address} on_change={(e) => set_address(e.target.value)} />
                <Input label="Opening Hours" value={openingHours} on_change={(e) => set_openingHours(e.target.value)} />
                <Input label="Image URL" value={imageUrl} on_change={(e) => set_imageUrl(e.target.value)} />
                <Input label="Categories" value={categories} on_change={(e) => set_categories(e.target.value)} />
                <Input label="Rating (1-5)" type="number" min="1" max="5" value={rating} on_change={(e) => set_rating(e.target.value)} />
                
                <div style={{ display: 'flex', gap: '10px' }}>
                    <Input label="Latitude" value={lat} on_change={(e) => set_lat(e.target.value)} />
                    <Input label="Longitude" value={lng} on_change={(e) => set_lng(e.target.value)} />
                </div>

                <Button type="submit">Save restaurant</Button>
            </form>
        );
    }

export default RestaurantForm;
