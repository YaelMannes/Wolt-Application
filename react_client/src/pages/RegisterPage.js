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
    const [display_name, set_display_name] = useState("");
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
        event.preventDefault();

        // TODO: Add full registration validation.
        // TODO: Decide how to send/store image according to your server.
        try {
            await register_user({
                username,
                password,
                display_name,
                image: image_preview
            });

            navigate("/login");
        } catch (err) {
            set_error("Registration failed.");
        }
    }

    return (
        <div className="centered-page">
            <form className="form-container" onSubmit={handle_register}>
                <div className="auth-logo">WoltApp</div>
                <h1 className="auth-title">Create account</h1>

                {image_preview && <img className="register-image-preview" src={image_preview} alt="Preview" />}

                <div className="register-upload-box" onClick={() => image_input_ref.current?.click()}>
                    Choose profile image
                </div>

                <input ref={image_input_ref} type="file" hidden onChange={handle_image_change} />

                <Input label="Username" value={username} on_change={(e) => set_username(e.target.value)} />
                <Input label="Display name" value={display_name} on_change={(e) => set_display_name(e.target.value)} />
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
