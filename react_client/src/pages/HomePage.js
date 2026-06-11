import { useEffect, useState } from "react";

import RestaurantForm from "../components/restaurants/RestaurantForm";
import Navbar from "../components/common/Navbar";
import SearchBar from "../components/common/SearchBar";
import RestaurantList from "../components/restaurants/RestaurantList";
import { get_restaurants, create_restaurant} from "../services/restaurants_service";
import { search_items } from "../services/search_service";
import "./HomePage.css";

// Displays the main home screen.
function HomePage() {
    const [restaurants, set_restaurants] = useState([]);
    const [search_value, set_search_value] = useState("");
    const [loading, set_loading] = useState(false);
    const [error, set_error] = useState("");
    const [isFormOpen, setIsFormOpen] = useState(false);

    useEffect(() => {
        load_restaurants();
    }, []);

    async function load_restaurants() {
        set_loading(true);
        set_error("");

        try {
            const data = await get_restaurants();
            console.log("restaurants from server:", data);
            set_restaurants(data);
        } catch (err) {
            console.log("restaurants error:", err);
            set_error("Failed to load restaurants.");
        } finally {
            set_loading(false);
        }
    }

    async function handle_search() {
        // TODO: Match search response to your server.
        try {
            const data = await search_items(search_value);
            set_restaurants(data.restaurants || data);
        } catch (err) {
            set_error("Search failed.");
        }
    }

    async function handleRemoveRestaurant(id) {
        set_restaurants((prev) => prev.filter((r) => r.id !== id));
}

    return (
    <>
    <Navbar
        user={localStorage.getItem("token") ? { display_name: "User" } : null}
        on_logout={() => {
            localStorage.removeItem("token");
            window.location.href = "/login";
        }}
        on_toggle_theme={() => {}}
    />

        <main className="page">
            <section className="home-hero">
                <h1 className="home-hero-title">Food delivered near you</h1>
                <p className="home-hero-text">Discover restaurants, dishes, and quick delivery options.</p>
                <SearchBar
                    value={search_value}
                    on_change={(e) => set_search_value(e.target.value)}
                    on_search={handle_search}
                />
            </section>

            {error && <p className="error-text">{error}</p>}
            {loading && <div className="empty-state">Loading restaurants...</div>}


            {/* Added the jumping window */}
            {isFormOpen && (
                <div className="modal-overlay">
                    <div className="modal-content">
                        <RestaurantForm on_submit={async (data) => {
                            try {
                                await create_restaurant(data); 
                                setIsFormOpen(false);
                                await load_restaurants();
                            } catch (err) {
                                alert("Error creating restaurant");
                            }
                        }} />
                        <button onClick={() => setIsFormOpen(false)}>Close</button>
                    </div>
                </div>
            )}

            <h2 className="section-title">Popular restaurants</h2>
            <RestaurantList 
                restaurants={restaurants} 
                onDelete={handleRemoveRestaurant}
            >
                {/* Added button show only if user logged in*/}
                {localStorage.getItem("token") && (
                    <div className="restaurant-card-wrapper">
                        <div className="add-card restaurant-card" onClick={() => { setIsFormOpen(true) }}>
                            <div className="plus-icon">+</div>
                            <p className="restaurant-card-title">Add New Restaurant</p>
                        </div>
                    </div>
                )}
            </RestaurantList>
        </main>
    </>
    );
}

export default HomePage;
