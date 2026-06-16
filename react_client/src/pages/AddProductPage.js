import { useRef, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Button from "../components/common/Button";
import Input from "../components/common/Input";
import { create_product } from "../services/products_service";
import "./AddRestaurantPage.css";

// Constants for form selection
const CATEGORIES = ["Appetizers", "Breakfast", "Main Course","Soups", "Dessert", "Salads", "Drinks", "Alcoholic Beverages",  "Sushi", "Combo"];
const DIETARY_OPTIONS = ["Vegan", "Gluten-Free", "Spicy", "Vegetarian", "Nut-Free", "Lactose-Free", "Special" ];

function AddProductPage() {
    const { id } = useParams();
    const restaurantId = id;
    const navigate = useNavigate();

    // Form state management
    const [name, set_name] = useState("");
    const [description, set_description] = useState("");
    const [price, set_price] = useState("");
    const [calories, set_calories] = useState("");
    const [ingredients, set_ingredients] = useState("");
    const [category, set_category] = useState("");
    const [preparationTime, set_preparationTime] = useState("");
    const [isAvailable, set_isAvailable] = useState(true);
    const [dietaryInfo, set_dietaryInfo] = useState([]); // New state for dietary options
    
    const [image_preview, set_image_preview] = useState("");
    const image_input_ref = useRef(null);
    const [error, set_error] = useState("");

    // Toggle logic for dietary info (multi-select)
    const toggle_dietary = (option) => {
        set_dietaryInfo(prev => 
            prev.includes(option) ? prev.filter(item => item !== option) : [...prev, option]
        );
    };

    function handle_image_change(event) {
        const file = event.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            
            reader.onloadend = () => {
                set_image_preview(reader.result); 
            };
            
            reader.readAsDataURL(file); 
        }
    }

    async function handle_submit(event) {
        event.preventDefault();
        set_error("");

        // Basic form validation
        if (!name.trim()) { set_error("Product name is required."); return; }
        if (!price || parseFloat(price) <= 0) { set_error("Please enter a valid price."); return; }
        if (!category) { set_error("Please select a category."); return; }
        if (!image_preview) { set_error("Product image is required."); return; }

        try {
            await create_product(restaurantId, {
                name,
                description,
                price: parseFloat(price),
                calories: parseInt(calories) || 0,
                ingredients: ingredients.split(",").map(i => i.trim()),
                category,
                preparationTime: parseInt(preparationTime) || 0,
                isAvailable,
                dietaryInfo, // Include the new dietary information
                imageUrl: image_preview
            });
            navigate(`/restaurants/${restaurantId}`);
        } catch (err) {
            set_error(err.message || "Failed to create product.");
        }
    }

    return (
        <div className="centered-page">
            <form className="form-container" onSubmit={handle_submit}>
                <h1 className="auth-title">Add New Product</h1>

                {/* Image Upload section */}
                {image_preview && <img className="register-image-preview" src={image_preview} alt="Preview" />}
                <div className="register-upload-box" onClick={() => image_input_ref.current?.click()}>
                    <span className="register-upload-icon">+</span>
                    <span>Choose Product Image</span>
                </div>
                <input ref={image_input_ref} type="file" hidden accept="image/*" onChange={handle_image_change} />

                <Input label="Product Name" value={name} on_change={(e) => set_name(e.target.value)} />
                <div className="form-group">
                    <Input 
                        label="Description" 
                        value={description} 
                        on_change={(e) => {
                            if (e.target.value.length <= 35) {
                                set_description(e.target.value);
                            }
                        }} 
                    />
                    <p style={{ fontSize: '12px', color: description.length >= 35 ? 'red' : '#666' }}>
                        {description.length} / 35 characters
                    </p>
                </div>               
                <div className="form-group" style={{ display: 'flex', gap: '10px' }}>
                    <Input label="Price (₪)" type="number" value={price} on_change={(e) => set_price(e.target.value)} />
                    <Input label="Calories" type="number" value={calories} on_change={(e) => set_calories(e.target.value)} />
                </div>

                <Input 
                    label="Ingredients" 
                    value={ingredients} 
                    on_change={(e) => {
                        if (e.target.value.length <= 50) {
                            set_ingredients(e.target.value);
                        }
                    }} 
                />
                <p style={{ fontSize: '11px', color: description.length >= 50 ? 'red' : '#666', marginTop: '4px' }}>
                    {ingredients.length} / 50 characters
                </p>

                {/* Category selection */}
                <div className="form-group">
                    <label className="input-label">Category</label>
                    <div className="selection-container">
                        {CATEGORIES.map(cat => (
                            <button key={cat} type="button" className={`selection-btn ${category === cat ? 'active' : ''}`} onClick={() => set_category(cat)}>
                                {cat}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Dietary info selection */}
                <div className="form-group">
                    <label className="input-label">Dietary Info</label>
                    <div className="selection-container">
                        {DIETARY_OPTIONS.map(option => (
                            <button 
                                key={option} 
                                type="button" 
                                className={`selection-btn ${dietaryInfo.includes(option) ? 'active' : ''}`} 
                                onClick={() => toggle_dietary(option)}
                            >
                                {option}
                            </button>
                        ))}
                    </div>
                </div>

                <Input label="Preparation Time (min)" type="number" value={preparationTime} on_change={(e) => set_preparationTime(e.target.value)} />

                <div className="form-group">
                    <label className="input-label">
                        <input type="checkbox" checked={isAvailable} onChange={(e) => set_isAvailable(e.target.checked)} />
                        Is Available for Order
                    </label>
                </div>

                {error && <p className="error-text">{error}</p>}

                <Button type="submit" full_width={true}>Save Product</Button>
                
                <div style={{ marginTop: '20px', textAlign: 'center' }}>
                    <Button type="button" on_click={() => navigate(-1)} variant="secondary">Cancel</Button>
                </div>
            </form>
        </div>
    );
}

export default AddProductPage;