import Navbar from "../components/common/Navbar";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import Button from "../components/common/Button";
import Input from "../components/common/Input";
import { login_user } from "../services/auth_service";
import "./LoginPage.css";

// Displays the login screen.
function LoginPage() {
    const [username, set_username] = useState("");
    const [password, set_password] = useState("");
    const [error, set_error] = useState("");

    const navigate = useNavigate();

async function handle_login(event) {

    // Prevents the browser from refreshing the page.
    event.preventDefault();

    // Clear previous error message.
    set_error("");

    // Validate username field.
    if (!username.trim()) {
        set_error("Username is required.");
        return;
    }

    // Validate password field.
    if (!password.trim()) {
        set_error("Password is required.");
        return;
    }

try {
                const loginResponse = await login_user(username, password);

        const userResponse = await fetch(`http://localhost:8080/api/users/${loginResponse.user.id}`, {
            headers: {
                Authorization: `Bearer ${loginResponse.token}`
            }
        });

        if (userResponse.ok) {
            const fullUser = await userResponse.json();
            localStorage.setItem("user", JSON.stringify(fullUser));
        }

        // Navigate to home page
        navigate("/");
    } catch (err) {
        set_error("Invalid username or password.");
    }
}

return (
    <>
        <Navbar
            user={null}
            on_logout={() => {}}
            on_toggle_theme={() => {}}
        />

        <div className="centered-page">
            <form className="form-container" onSubmit={handle_login}>
                <div className="auth-logo">Wolt</div>
                <h1 className="auth-title">Log in</h1>
                <p className="auth-subtitle">Welcome back</p>

                <Input label="Username" value={username} on_change={(e) => set_username(e.target.value)} />
                <Input label="Password" type="password" value={password} on_change={(e) => set_password(e.target.value)} />

                {error && <p className="error-text">{error}</p>}

                <Button type="submit" full_width={true}>Log in</Button>

                <p className="auth-link">
                    New user? <Link to="/register">Create account</Link>
                </p>
            </form>
        </div>
    </>
);
}
export default LoginPage;
