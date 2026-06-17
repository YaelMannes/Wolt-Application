import { useRef, useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useTheme } from "../theme/ThemeContext";

import Button from "../components/common/Button";
import Input from "../components/common/Input";
import { register_user } from "../services/auth_service";
import "./LoginPage.css";
import "./RegisterPage.css";

const USER_ROLES = ["regular", "restaurant_owner"]
const PHONE_PREFIXES = ["050", "052", "053", "054", "055", "056", "057", "058", "059"];

// Displays the user registration screen.
function RegisterPage() {
    const [username, set_username] = useState("");
    const [password, set_password] = useState("");
    const [confirm_password, set_confirm_password] = useState("");
    const [name, set_name] = useState("");
    const [phone, set_phone] = useState("");
    const [phonePrefix, set_phonePrefix] = useState("050");
    const [phoneNumber, set_phoneNumber] = useState("");
    const [address, set_address] = useState("");
    const [email, set_email] = useState("");
    const [image_preview, set_image_preview] = useState("");
    const [role, set_role] = useState("regular");
    const [geolocation, set_geolocation] = useState({ lat: 0, lng: 0 });
    const [error, set_error] = useState("");

    const image_input_ref = useRef(null);
    const navigate = useNavigate();
    const { theme, toggleTheme } = useTheme();

    function handle_image_change(event) {
        const file = event.target.files?.[0];

        if (!file) {
            return;
        }

        const reader = new FileReader();

        reader.onloadend = () => {
            set_image_preview(reader.result);
        };

        reader.readAsDataURL(file);
    }

async function handle_register(event) {
    // Prevents the browser from refreshing the page.
    event.preventDefault();

    // Clear previous error message.
    set_error("");

    // Validate username field.
    if (!username.trim()) {
        set_error("Username is required.");
        return;
    }

    // Validate full name field.
    if (!name.trim()) {
        set_error("Full name is required.");
        return;
    }

    // Validate phone field.
    if (phoneNumber.length < 7) {
        set_error("Please enter a valid 7-digit phone number.");
        return;
    }

    // Validate address field.
    if (!address.trim()) {
        set_error("Address is required.");
        return;
    }

    // Validate email field.
    if (!email.trim()) {
        set_error("Email is required.");
        return;
    }

    // If email was entered, validate its format.
    if (email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        set_error("Email is not valid.");
        return;
    }

    // Validate role field.
    if (!role) {
        set_error("Account type is required."); return;
    }

    // Validate geolocation field.
    if (!geolocation || geolocation.lat === 0 || geolocation.lng === 0) {
        set_error("Location is required."); return;
    }

    // Validate password field.
    if (!password.trim()) {
        set_error("Password is required.");
        return;
    }

    // Validate minimum password length.
    if (password.length < 8) {
        set_error("Password must be at least 8 characters long.");
        return;
    }

    // Validate that password contains at least one letter.
    if (!/[A-Za-z]/.test(password)) {
        set_error("Password must contain at least one letter.");
        return;
    }

    // Validate that password contains at least one number.
    if (!/[0-9]/.test(password)) {
        set_error("Password must contain at least one number.");
        return;
    }

    // Validate password confirmation field.
    if (!confirm_password.trim()) {
        set_error("Please confirm your password.");
        return;
    }

    // Validate that both passwords match.
    if (password !== confirm_password) {
        set_error("Passwords do not match.");
        return;
    }

    // Validate profile image selection.
    if (!image_preview) {
        set_error("Profile image is required.");
        return;
    }

    try {
        // Send registration details to the server.
        await register_user({
            username,
            password,
            name,
            phone: `${phonePrefix}${phoneNumber}`,
            address,
            email,
            image: image_preview,
            role,
            geolocation
        });

        // If registration succeeded, move the user to the login page.
        navigate("/login");
        } catch (err) {
            set_error(err.message);
        }
}

    return (
    <div className="centered-page">
        <form className="form-container" onSubmit={handle_register}>
            <div className="register-top-actions">
                <Link to="/" className="back-home-link">
                    ← Back to Home
                </Link>

                <button
                    type="button"
                    className="theme-button"
                    onClick={toggleTheme}
                >
                    {theme === "dark" ? "Dark" : "Light"}
                </button>
            </div>
                <div className="auth-logo">Wolt</div>
                <h1 className="auth-title">Create account</h1>

                {image_preview && <img className="register-image-preview" src={image_preview} alt="Preview" />}

                <div className="register-upload-box" onClick={() => image_input_ref.current?.click()}>
                <span className="register-upload-icon">+</span>
                <span>Click to choose profile image</span>
                </div>
                <p className="register-helper-text">
                JPG, PNG or WEBP image
                </p>

                <input
                    ref={image_input_ref}
                    type="file"
                    accept="image/*"
                    hidden
                    onChange={handle_image_change}
                />
                <Input label="Username" value={username} on_change={(e) => set_username(e.target.value)} />
                <Input label="Full name" value={name} on_change={(e) => set_name(e.target.value)} />

                <div className="form-group">
                    <label className="input-label">Account Type</label>
                    <div className="selection-container">
                        {USER_ROLES.map(r => (
                            <button key={r} type="button" 
                                    className={`selection-btn ${role === r ? 'active' : ''}`} 
                            onClick={() => set_role(r)}>
                                {r === "regular" ? "Regular User" : "Restaurant Owner"}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Phone Input with prefix selector */}
                <div className="form-group">
                    <label className="input-label">Phone Number</label>
                    <div style={{ display: 'flex', gap: '8px' }}>
                        <select 
                            className="app-input" 
                            style={{ width: '80px' }} 
                            value={phonePrefix} 
                            onChange={(e) => set_phonePrefix(e.target.value)}
                        >
                            {PHONE_PREFIXES.map(p => <option key={p} value={p}>{p}</option>)}
                        </select>
                        <input 
                            className="app-input" 
                            type="text" 
                            value={phoneNumber} 
                            maxLength="7" 
                            placeholder="XXXXXXX"
                            onChange={(e) => set_phoneNumber(e.target.value.replace(/\D/g, ""))} 
                        />
                    </div>
                </div>

                <Input label="Address" value={address} on_change={(e) => set_address(e.target.value)} />
                <Input label="Email" type="text" value={email} placeholder="name@example.com" on_change={(e) => set_email(e.target.value)} />
                <Input label="Password" type="password" value={password} on_change={(e) => set_password(e.target.value)} />
                <Input label="Confirm password" type="password" value={confirm_password} on_change={(e) => set_confirm_password(e.target.value)} />

                <div className="form-group">
                    <div style={{ display: 'flex', gap: '10px' }}>
                        <div style={{ flex: 1 }}>
                            <Input 
                                label="Latitude" 
                                type="number" 
                                value={geolocation.lat} 
                                on_change={(e) => set_geolocation(prev => ({ ...prev, lat: parseFloat(e.target.value) }))}
                            />
                        </div>
                        <div style={{ flex: 1 }}>
                            <Input 
                                label="Longitude" 
                                type="number" 
                                value={geolocation.lng} 
                                on_change={(e) => set_geolocation(prev => ({ ...prev, lng: parseFloat(e.target.value) }))}
                            />
                        </div>
                    </div>
                </div>
            
                {error && <p className="error-text">{error}</p>}

                <Button type="submit" full_width={true}>Register</Button>

                <p className="auth-link">
                    Already registered? <Link to="/login">Log in</Link>
                </p>
            </form>
        </div>
    );
}

export default RegisterPage;
