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
        // TODO: Fetch user profile data from server if endpoint exists.
    }, []);

    function handle_logout() {
        logout_user();
        navigate("/login");
    }

    if (!user) {
        return (
            <main className="page">
                <section className="profile-card">
                    <h1 className="profile-name">User Profile</h1>
                    <p className="profile-username">Profile data will be loaded here.</p>
                    <Button on_click={handle_logout}>Logout</Button>
                </section>
            </main>
        );
    }

    return (
        <main className="page">
            <section className="profile-card">
                <img className="profile-image" src={user.image} alt={user.display_name} />
                <h1 className="profile-name">{user.display_name}</h1>
                <p className="profile-username">@{user.username}</p>

                <Button on_click={handle_logout}>Logout</Button>
            </section>
        </main>
    );
}

export default UserProfilePage;
