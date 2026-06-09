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
        event.preventDefault();

        // TODO: Add full validation.
        // TODO: Match token response to your server.
        try {
            await login_user(username, password);
            navigate("/");
        } catch (err) {
            set_error("Invalid username or password.");
        }
    }

    return (
        <div className="centered-page">
            <form className="form-container" onSubmit={handle_login}>
                <div className="auth-logo">WoltApp</div>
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
    );
}

export default LoginPage;
