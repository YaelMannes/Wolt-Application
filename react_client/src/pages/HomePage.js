import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/common/Navbar";
import SearchBar from "../components/common/SearchBar";
import RestaurantList from "../components/restaurants/RestaurantList";
import { get_restaurants } from "../services/restaurants_service";
import { search_items } from "../services/search_service";
import "./HomePage.css";

// Displays the main home screen.
function HomePage() {
    const [restaurants, set_restaurants] = useState([]);
    const [search_value, set_search_value] = useState("");
    const [loading, set_loading] = useState(false);
    const [userLocation, setUserLocation] = useState(null);
    const [error, set_error] = useState("");
    const navigate = useNavigate();

    const [selectedCuisine, setSelectedCuisine] = useState("All"); // בחירה אחת
    const [selectedDietary, setSelectedDietary] = useState([]);
    
    // Parse the user object from localStorage to access roles and ID
    const user = JSON.parse(localStorage.getItem("user") || "{}");

    useEffect(() => {

        // Load all restaurants from the database
        load_restaurants();

        // Use the manually provided location from the stored user object
        if (user && user.geolocation) {
            setUserLocation(user.geolocation);
        }
    }, []);

    // Load all restaurants from the API
    async function load_restaurants() {
        set_loading(true);
        set_error("");

        try {
            const data = await get_restaurants();
            set_restaurants(data);
        } catch (err) {
            console.log("restaurants error:", err);
            set_error("Failed to load restaurants.");
        } finally {
            set_loading(false);
        }
    }

    // Handle search functionality
    async function handle_search() {
        set_loading(true);
        try {
            const data = await search_items(search_value);

            set_restaurants(data.restaurants || []); 
            setSelectedCuisine("All");
            setSelectedDietary([]);
            set_error("");
        } catch (err) {
            console.error("Search error:", err);
            set_error("Search failed.");
            set_restaurants([]);
        } finally {
            set_loading(false);
        }
    }

    // clear search
    async function handle_clear_search() {
        set_search_value("");
        setSelectedCuisine("All");
        setSelectedDietary([]);
        await load_restaurants();
}

    // Update state after removing a restaurant
    async function handleRemoveRestaurant(id) {
        set_restaurants((prev) => prev.filter((r) => r.id !== id));
    }

    const cuisines = ["All", "Italian", "Asian", "Burger", "Mexican", "Middle Eastern", "Fast Food", "Fine Dining", "Cafe", "Pub"];
    const dietaryOptions = ["Kosher", "Vegan", "Gluten-Free", "Spicy", "Vegetarian", "Nut-Free", "Lactose-Free"];

    const normalize = (s) => (s || "").toString().toLowerCase().replace(/[^a-z0-9]/g, "");

    const displayedRestaurants = restaurants.filter((r) => {
    const matchesCuisine = selectedCuisine === "All" || normalize(r.cuisine) === normalize(selectedCuisine);
    
    const matchesDietary = selectedDietary.every(diet => r.categories?.includes(diet));
    
    return matchesCuisine && matchesDietary;
});

    return (
        <>
            <Navbar
                user={JSON.parse(localStorage.getItem("user"))}
                on_logout={() => {
                    localStorage.removeItem("token");
                    localStorage.removeItem("user");
                    window.location.href = "/login";
                }}
            />

            <main className="page">
                <section className="home-hero">
                    <h1 className="home-hero-title">Food delivered near you</h1>
                    <p className="home-hero-text">Discover restaurants, dishes, and quick delivery options.</p>
                    <SearchBar
                        value={search_value}
                        on_change={(e) => set_search_value(e.target.value)}
                        on_search={handle_search}
                        on_clear={handle_clear_search}
                        placeholder="Search restaurants"
                    />
                </section>

                {error && <p className="error-text">{error}</p>}
                {loading && <div className="empty-state">Loading restaurants...</div>}

                <div className="category-row">
                    {cuisines.map(c => (
                        <div key={c} className={`category-pill ${selectedCuisine === c ? "active" : ""}`} 
                             onClick={() => {
                                if (selectedCuisine === c) {
                                    setSelectedCuisine("All"); 
                                } else {
                                    setSelectedCuisine(c);
                                }
                                }}>{c}</div>
                        ))}
                </div>

                <div className="main-content-wrapper" style={{ display: 'flex', gap: '20px', marginTop: '20px' }}>
        
                <h3 className="filter-label"></h3>
                    <div className="dietary-row">
                        {dietaryOptions.map(d => (
                            <div key={d} className={`dietary-pill-small ${selectedDietary.includes(d) ? "active" : ""}`} 
                                onClick={() => {
                                    setSelectedDietary(prev => 
                                        prev.includes(d) ? prev.filter(i => i !== d) : [...prev, d]
                                    );
                                }}>{d}</div>
                        ))}
                    </div>
                    <section className="restaurants-section">
            
            
                    </section>
                </div>

                <h2 className="section-title">Popular restaurants</h2>

                {/* Only display 'Add New Restaurant' card if the user is a restaurant owner */}
                {user.role === "restaurant_owner" && (
                    <div className="restaurant-card-wrapper" style={{ marginBottom: "20px" }}>
                        <div className="add-card restaurant-card" onClick={() => navigate("/add-restaurant")}>
                            <div className="plus-icon">+</div>
                            <p className="restaurant-card-title">Add New Restaurant</p>
                        </div>
                    </div>
                )}

                <RestaurantList 
                    restaurants={displayedRestaurants} 
                    userLocation={userLocation}
                    onDelete={handleRemoveRestaurant} 
                />
            </main>
        </>
    );
}

export default HomePage;