import { useRef, useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Button from "../components/common/Button";
import Input from "../components/common/Input";
import { get_restaurant_by_id, update_restaurant } from "../services/restaurants_service";
import "./RegisterPage.css"; 
import "./AddRestaurantPage.css"; 

const CUISINE_TYPES = ["Italian", "Asian", "Burger", "Mexican", "Middle Eastern", "Fast Food", "Fine Dining", "Cafe", "Pub"];
const DIETARY_OPTIONS = ["Kosher", "Vegan", "Gluten-Free", "Spicy", "Vegetarian", "Nut-Free", "Lactose-Free" ];
const PHONE_PREFIXES = ["050", "052", "053", "054", "055", "056", "057", "058", "059"];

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
    const [phonePrefix, set_phonePrefix] = useState("050");
    const [phoneNumber, set_phoneNumber] = useState("");
    
    const [error, set_error] = useState("");

    useEffect(() => {
        async function fetch_data() {
            try {
                const data = await get_restaurant_by_id(id);
                if (data) {
                    set_name(data.name);
                    set_cuisine(data.cuisine);
                    set_address(data.address);
                    set_rating(data.rating);
                    set_selected_dietary(data.categories || []);
                    set_image_preview(data.imageUrl);
                    set_lat(data.geolocation?.lat || 0);
                    set_lng(data.geolocation?.lng || 0);
                    
                    if (data.phone) {
                        const prefix = PHONE_PREFIXES.find(p => data.phone.startsWith(p)) || "050";
                        set_phonePrefix(prefix);
                        set_phoneNumber(data.phone.replace(prefix, ""));
                    }
                    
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
            const reader = new FileReader();
            
            reader.onloadend = () => {
                set_image_preview(reader.result); 
            };
        
            reader.readAsDataURL(file);
        }
    }

    // Fixed: Ensure the function is marked as async
    async function handle_submit(event) {
        event.preventDefault();
        set_error("");

        // Validation logic
        if (!name.trim()) { set_error("Restaurant name is required."); return; }
        if (!cuisine) { set_error("Please select a cuisine type."); return; }
        if (!address.trim()) { set_error("Address is required."); return; }
        if (phoneNumber.length !== 7) { set_error("Please enter a valid 7-digit phone number."); return; }
        if (parseFloat(lat) === 0 || parseFloat(lng) === 0) { set_error("Please enter valid Geolocation."); return; }
        if (rating === 0) { set_error("Please select a rating."); return; }
        if (!image_preview) { set_error("Restaurant image is required."); return; }

        try {
            await update_restaurant(id, { 
                name,
                cuisine, 
                address,
                phone: `${phonePrefix}${phoneNumber}`,
                openingHours: `${openTime} - ${closeTime}`,
                imageUrl: image_preview,
                rating,
                categories: selected_dietary,
                geolocation: { lat: parseFloat(lat), lng: parseFloat(lng) }
            });
            navigate(-1); 
        } catch (err) {
            set_error(err.message || "Failed to update restaurant.");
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

                <div className="form-group">
                    <label className="input-label">Phone Number</label>
                    <div className="phone-input-container">
                        <select className="phone-prefix" value={phonePrefix} onChange={(e) => set_phonePrefix(e.target.value)}>
                            {PHONE_PREFIXES.map(p => <option key={p} value={p}>{p}</option>)}
                        </select>
                        <input className="phone-number" type="text" value={phoneNumber} placeholder="1234567" maxLength="7" 
                               onChange={(e) => set_phoneNumber(e.target.value.replace(/\D/g, ""))} />
                    </div>
                </div>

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
                            <button key={opt} type="button" className={`selection-btn ${selected_dietary.includes(opt) ? 'active' : ''}`} 
                                    onClick={() => set_selected_dietary(prev => prev.includes(opt) ? prev.filter(o => o !== opt) : [...prev, opt])}>
                                {opt}
                            </button>
                        ))}
                    </div>
                </div>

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