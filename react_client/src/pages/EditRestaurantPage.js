import { useRef, useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Button from "../components/common/Button";
import Input from "../components/common/Input";
import { get_restaurant_by_id, update_restaurant } from "../services/restaurants_service";
import "./RegisterPage.css"; 
import "./AddRestaurantPage.css"; 

const CUISINE_TYPES = ["Italian", "Asian", "Burger", "Mexican", "Middle Eastern", "Fast Food", "Fine Dining", "Cafe", "Pub"];
const DIETARY_OPTIONS = ["Kosher", "Vegetarian", "Vegan", "Gluten-Free"];

function EditRestaurantPage() {
    const { id } = useParams();
    const navigate = useNavigate();
    const image_input_ref = useRef(null);
    
    const [name, set_name] = useState("");
    const [cuisine, set_cuisine] = useState("");
    const [address, set_address] = useState("");
    const [openTime, set_openTime] = useState("09:00");
    const [closeTime, set_closeTime] = useState("22:00");
    const [lat, set_lat] = useState(0);
    const [lng, set_lng] = useState(0);
    const [image_preview, set_image_preview] = useState("");
    const [rating, set_rating] = useState(0);
    const [selected_dietary, set_selected_dietary] = useState([]);
    const [phone, set_phone] = useState("");
    const [error, set_error] = useState("");

    useEffect(() => {
        async function fetch_data() {
            try {
                const data = await get_restaurant_by_id(id);
                if (data) {
                    set_name(data.name);
                    set_cuisine(data.cuisine);
                    set_address(data.address);
                    set_phone(data.phone || "");
                    set_rating(data.rating);
                    set_selected_dietary(data.categories || []);
                    set_image_preview(data.imageUrl);
                    set_lat(data.geolocation?.lat || 0);
                    set_lng(data.geolocation?.lng || 0);
                    const times = data.openingHours?.split(" - ");
                    if (times?.length === 2) {
                        set_openTime(times[0]);
                        set_closeTime(times[1]);
                    }
                }
            } catch (err) {
                set_error("Failed to load restaurant data.");
            }
        }
        fetch_data();
    }, [id]);

    function handle_image_change(event) {
        const file = event.target.files?.[0];
        if (file) {
            set_image_preview(URL.createObjectURL(file));
        }
    }

    async function handle_submit(event) {
        event.preventDefault();
        set_error("");

        if (!name.trim() || !cuisine || !address.trim() || rating === 0) {
            set_error("Please fill in all required fields.");
            return;
        }

        try {
            await update_restaurant(id, { 
                name,
                cuisine, 
                address,
                phone,
                openingHours: `${openTime} - ${closeTime}`,
                imageUrl: image_preview,
                rating,
                categories: selected_dietary,
                geolocation: { lat: parseFloat(lat), lng: parseFloat(lng) }
            });
            // חזרה לדף הקודם במקום ניווט לדף מסעדה ספציפי
            navigate(-1); 
        } catch (err) {
            set_error("Failed to update restaurant.");
        }
    }

    return (
        <div className="centered-page">
            <form className="form-container" onSubmit={handle_submit}>
                <h1 className="auth-title">Edit Restaurant</h1>

                <div className="register-image-container" onClick={() => image_input_ref.current?.click()} style={{ cursor: 'pointer', textAlign: 'center' }}>
                    {image_preview && <img className="register-image-preview" src={image_preview} alt="Preview" />}
                    <p style={{ fontSize: '12px', color: '#666', marginTop: '5px' }}>Click image to change</p>
                </div>
                <input ref={image_input_ref} type="file" hidden accept="image/*" onChange={handle_image_change} />

                <Input label="Name" value={name} on_change={(e) => set_name(e.target.value)} />

                <div className="form-group">
                    <label className="input-label">Cuisine Type</label>
                    <div className="selection-container">
                        {CUISINE_TYPES.map(type => (
                            <button key={type} type="button" className={`selection-btn ${cuisine === type ? 'active' : ''}`} onClick={() => set_cuisine(type)}>
                                {type}
                            </button>
                        ))}
                    </div>
                </div>

                <Input label="Address" value={address} on_change={(e) => set_address(e.target.value)} />

                <Input label="Phone Number" type="tel" value={phone} on_change={(e) => set_phone(e.target.value)} />

                <div className="form-group">
                    <label className="input-label">Opening Hours</label>
                    <div style={{ display: 'flex', gap: '10px', marginTop: '8px' }}>
                        <input type="time" className="app-input" value={openTime} onChange={(e) => set_openTime(e.target.value)} />
                        <input type="time" className="app-input" value={closeTime} onChange={(e) => set_closeTime(e.target.value)} />
                    </div>
                </div>

                <div className="form-group">
                    <label className="input-label">Dietary Options</label>
                    <div className="selection-container">
                        {DIETARY_OPTIONS.map(opt => (
                            <button key={opt} type="button" className={`selection-btn ${selected_dietary.includes(opt) ? 'active' : ''}`} onClick={() => set_selected_dietary(prev => prev.includes(opt) ? prev.filter(o => o !== opt) : [...prev, opt])}>
                                {opt}
                            </button>
                        ))}
                    </div>
                </div>

                {/* כאן הוספתי את העיצוב לכוכבים */}
                <div className="form-group">
                    <label className="input-label">Rating</label>
                    <div className="rating-container" style={{ fontSize: '40px', display: 'flex', justifyContent: 'center', cursor: 'pointer' }}>
                        {[1, 2, 3, 4, 5].map(star => (
                            <span key={star} onClick={() => set_rating(star)} style={{ color: star <= rating ? "#FFD700" : "#ccc" }}>★</span>
                        ))}
                    </div>
                </div>

                <div className="form-group" style={{ display: 'flex', gap: '10px' }}>
                    <Input label="Latitude" type="number" value={lat} on_change={(e) => set_lat(e.target.value)} />
                    <Input label="Longitude" type="number" value={lng} on_change={(e) => set_lng(e.target.value)} />
                </div>

                {error && <p className="error-text">{error}</p>}

                <Button type="submit" full_width={true}>Save Changes</Button>
                
                <div style={{ marginTop: '30px', textAlign: 'center' }}>
                    <Button type="button" on_click={() => navigate(-1)} variant="secondary">Cancel</Button>
                </div>
            </form>
        </div>
    );
}

export default EditRestaurantPage;