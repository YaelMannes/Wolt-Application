import { useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import Button from "../components/common/Button";
import Input from "../components/common/Input";
import { register_user } from "../services/auth_service";
import "./LoginPage.css";
import "./RegisterPage.css";

// Displays the user registration screen.
function RegisterPage() {
    const [username, set_username] = useState("");
    const [password, set_password] = useState("");
    const [confirm_password, set_confirm_password] = useState("");
    const [name, set_name] = useState("");
    const [phone, set_phone] = useState("");
    const [address, set_address] = useState("");
    const [email, set_email] = useState("");
    const [image_preview, set_image_preview] = useState("");
    const [error, set_error] = useState("");

    const image_input_ref = useRef(null);
    const navigate = useNavigate();

    function handle_image_change(event) {
        const file = event.target.files?.[0];

        if (!file) {
            return;
        }

        const image_url = URL.createObjectURL(file);
        set_image_preview(image_url);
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
    if (!phone.trim()) {
        set_error("Phone is required.");
        return;
    }

    // Validate address field.
    if (!address.trim()) {
        set_error("Address is required.");
        return;
    }

    // If email was entered, validate its format.
    if (email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        set_error("Email is not valid.");
        return;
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
            phone,
            address,
            email,
            image: image_preview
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
            <Input label="Phone" value={phone} on_change={(e) => set_phone(e.target.value)} />
            <Input label="Address" value={address} on_change={(e) => set_address(e.target.value)} />
            <Input label="Email" type="text" value={email} placeholder="name@example.com" on_change={(e) => set_email(e.target.value)} />
            <Input label="Password" type="password" value={password} on_change={(e) => set_password(e.target.value)} />
            <Input label="Confirm password" type="password" value={confirm_password} on_change={(e) => set_confirm_password(e.target.value)} />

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
