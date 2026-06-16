import { useEffect, useRef, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Button from "../components/common/Button";
import Input from "../components/common/Input";
import { get_product_by_id, update_product } from "../services/products_service";
import "./AddRestaurantPage.css";

const CATEGORIES = ["Appetizers", "Breakfast", "Main Course", "Soups", "Dessert", "Salads", "Drinks", "Alcoholic Beverages", "Sushi", "Combo"];
const DIETARY_OPTIONS = ["Vegan", "Gluten-Free", "Spicy", "Vegetarian", "Nut-Free", "Lactose-Free", "Special"];

function EditProductPage() {
    const { restaurantId, productId } = useParams();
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
    const [dietaryInfo, set_dietaryInfo] = useState([]);
    const [image_preview, set_image_preview] = useState("");
    const [error, set_error] = useState("");
    const [loading, set_loading] = useState(true);

    const image_input_ref = useRef(null);

    // Load existing product data
    useEffect(() => {
        
        async function loadProduct() {
            try {
                const data = await get_product_by_id(restaurantId, productId);
                set_name(data.name);
                set_description(data.description);
                set_price(data.price);
                set_calories(data.calories);
                set_ingredients(data.ingredients?.join(", ") || "");
                set_category(data.category);
                set_preparationTime(data.preparationTime);
                set_isAvailable(data.isAvailable);
                set_dietaryInfo(data.dietaryInfo || []);
                set_image_preview(data.imageUrl);
                set_loading(false);
            } catch (err) {
                set_error("Failed to load product data.");
                set_loading(false);
            }
        }
        loadProduct();
    }, [restaurantId, productId]);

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

        if (!name.trim()) { set_error("Product name is required."); return; }
        if (!price || parseFloat(price) <= 0) { set_error("Please enter a valid price."); return; }
        if (!category) { set_error("Please select a category."); return; }

        try {
            await update_product(restaurantId, productId, {
                name,
                description,
                price: parseFloat(price),
                calories: parseInt(calories) || 0,
                ingredients: ingredients.split(",").map(i => i.trim()),
                category,
                preparationTime: parseInt(preparationTime) || 0,
                isAvailable,
                dietaryInfo,
                imageUrl: image_preview
            });
            navigate(`/restaurants/${restaurantId}`);
        } catch (err) {
            set_error(err.message || "Failed to update product.");
        }
    }

    if (loading) return <div className="centered-page">Loading...</div>;

    return (
        <div className="centered-page">
            <form className="form-container" onSubmit={handle_submit}>
                <h1 className="auth-title">Edit Product</h1>

                {image_preview && <img className="register-image-preview" src={image_preview} alt="Preview" />}
                <div className="register-upload-box" onClick={() => image_input_ref.current?.click()}>
                    <span className="register-upload-icon">+</span>
                    <span>Change Product Image</span>
                </div>
                <input ref={image_input_ref} type="file" hidden accept="image/*" onChange={handle_image_change} />

                <Input label="Product Name" value={name} on_change={(e) => set_name(e.target.value)} />

                <Input 
                    label="Description" 
                    value={description} 
                    on_change={(e) => {
                        if (e.target.value.length <= 35) {
                            set_description(e.target.value);
                        }
                    }} 
                />
                <p style={{ fontSize: '11px', color: description.length >= 35 ? 'red' : '#666', marginBottom: '10px' }}>
                    {description.length} / 35 characters
                </p>
                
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
                <p style={{ fontSize: '11px', color: description.length >= 50 ? 'red' : '#666', marginBottom: '10px' }}>
                    {ingredients.length} / 50 characters
                </p>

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

                <Button type="submit" full_width={true}>Save Changes</Button>
                
                <div style={{ marginTop: '20px', textAlign: 'center' }}>
                    <Button type="button" on_click={() => navigate(-1)} variant="secondary">Cancel</Button>
                </div>
            </form>
        </div>
    );
}

export default EditProductPage;