import Navbar from "../components/common/Navbar";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import Button from "../components/common/Button";
import api_request from "../services/api";
import { logout_user } from "../services/auth_service";
import "./UserProfilePage.css";

// Displays the logged-in user's personal information.
function UserProfilePage() {
    const [user, set_user] = useState(null);
    const navigate = useNavigate();

    useEffect(() => {
        async function load_user_profile() {
            const saved_user = JSON.parse(localStorage.getItem("user"));

            if (!saved_user || !saved_user.id) {
                navigate("/login");
                return;
            }

            try {
                const full_user = await api_request(`/users/${saved_user.id}`);
                set_user(full_user);
            } catch (error) {
                navigate("/login");
            }
        }

        load_user_profile();
    }, [navigate]);

    function handle_logout() {
        logout_user();
        navigate("/login");
    }

 if (!user) {
    return (
        <>
            <Navbar
                user={JSON.parse(localStorage.getItem("user"))}
                on_logout={handle_logout}
                on_toggle_theme={() => {}}
            />

            <main className="page">
                <section className="profile-card">
                    <h1 className="profile-name">User Profile</h1>
                    <div className="profile-skeleton image"></div>
                    <div className="profile-skeleton line large"></div>
                    <div className="profile-skeleton line"></div>
                    <div className="profile-skeleton row"></div>
                    <div className="profile-skeleton row"></div>
                    <Button on_click={handle_logout}>Logout</Button>
                </section>
            </main>
        </>
    );
}

return (
    <>
        <Navbar
            user={user}
            on_logout={handle_logout}
            on_toggle_theme={() => {}}
        />

        <main className="page">
            <section className="profile-card">
                <img className="profile-image" src={user.image} alt={user.name} />

                <h1 className="profile-name">{user.name}</h1>

                <p className="profile-username">
                    Username: {user.username}
                </p>

                <div className="profile-info-row">
                    <span className="profile-info-label">📞 Phone</span>
                    <span className="profile-info-value">{user.phone}</span>
                </div>

                <div className="profile-info-row">
                    <span className="profile-info-label">📍 Address</span>
                    <span className="profile-info-value">{user.address}</span>
                </div>

                <div className="profile-info-row">
                    <span className="profile-info-label">✉️ Email</span>
                    <span className="profile-info-value">{user.email || "Not provided"}</span>
                </div>

                <div className="profile-info-row">
                    <span className="profile-info-label">👤 Role</span>
                    <span className="profile-info-value">{user.role}</span>
                </div>

                <Button on_click={handle_logout}>Logout</Button>
            </section>
        </main>
    </>
);
}

export default UserProfilePage;
