import { useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import Button from "../components/common/Button";
import Input from "../components/common/Input";
import { create_restaurant } from "../services/restaurants_service";
import "./RegisterPage.css"; 
import "./AddRestaurantPage.css"; 

const CUISINE_TYPES = ["Italian", "Asian", "Burger", "Mexican", "Middle Eastern"];
const DIETARY_OPTIONS = ["Kosher", "Vegetarian", "Vegan", "Gluten-Free"];

function AddRestaurantPage() {
    const [name, set_name] = useState("");
    const [cuisine, set_cuisine] = useState("");
    const [address, set_address] = useState("");
    const [openingHours, set_openingHours] = useState("");
    const [image_preview, set_image_preview] = useState("");
    const [rating, set_rating] = useState(0);
    const [selected_dietary, set_selected_dietary] = useState([]);
    
    const image_input_ref = useRef(null);
    const navigate = useNavigate();

    function handle_image_change(event) {
        const file = event.target.files?.[0];
        if (file) set_image_preview(URL.createObjectURL(file));
    }

    function toggle_dietary(option) {
        set_selected_dietary(prev => 
            prev.includes(option) ? prev.filter(o => o !== option) : [...prev, option]
        );
    }

    async function handle_submit(event) {
        event.preventDefault();
        try {
            await create_restaurant({ 
                name, cuisine, address, openingHours, 
                imageUrl: image_preview, dietary: selected_dietary, rating 
            });
            navigate("/");
        } catch (err) {
            console.error("Failed to create restaurant", err);
        }
    }

    return (
        <div className="centered-page">
            <form className="form-container" onSubmit={handle_submit}>
                <h1 className="auth-title">Add New Restaurant</h1>

                {image_preview && <img className="register-image-preview" src={image_preview} alt="Preview" />}
                <div className="register-upload-box" onClick={() => image_input_ref.current?.click()}>
                    <span className="register-upload-icon">+</span>
                    <span>Choose Image</span>
                </div>
                <input ref={image_input_ref} type="file" hidden accept="image/*" onChange={handle_image_change} />

                <Input label="Name" value={name} on_change={(e) => set_name(e.target.value)} />

                <div className="form-group">
                    <label className="input-label">Cuisine Type</label>
                    <div className="selection-container">
                        {CUISINE_TYPES.map(type => (
                            <button 
                                key={type} 
                                type="button" 
                                className={`selection-btn ${cuisine === type ? 'active' : ''}`}
                                onClick={() => set_cuisine(type)}
                            >
                                {type}
                            </button>
                        ))}
                    </div>
                </div>

                <Input label="Address" value={address} on_change={(e) => set_address(e.target.value)} />
                <Input label="Opening Hours" value={openingHours} on_change={(e) => set_openingHours(e.target.value)} />

                <div className="form-group">
                    <label className="input-label">Rating</label>
                    <div className="rating-container">
                        {[1, 2, 3, 4, 5].map(star => (
                            <span 
                                key={star} 
                                onClick={() => set_rating(star)} 
                                style={{ color: star <= rating ? "#FFD700" : "#ccc" }}
                            >
                                ★
                            </span>
                        ))}
                    </div>
                </div>

                <div className="form-group">
                    <label className="input-label">Dietary Options</label>
                    <div className="selection-container">
                        {DIETARY_OPTIONS.map(opt => (
                            <button 
                                key={opt} 
                                type="button" 
                                className={`selection-btn ${selected_dietary.includes(opt) ? 'active' : ''}`} 
                                onClick={() => toggle_dietary(opt)}
                            >
                                {opt}
                            </button>
                        ))}
                    </div>
                </div>

                <Button type="submit" full_width={true}>Save Restaurant</Button>
                <Button type="button" onClick={() => navigate(-1)} variant="secondary" style={{ marginTop: '10px' }}>
                    Cancel
                </Button>
            </form>
        </div>
    );
}

export default AddRestaurantPage;