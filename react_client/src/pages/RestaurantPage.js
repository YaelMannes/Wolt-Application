import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Navbar from "../components/common/Navbar";
import SearchBar from "../components/common/SearchBar";
import MenuList from "../components/menu/MenuList";
import { get_restaurant_by_id } from "../services/restaurants_service";
import { get_products_by_restaurant } from "../services/products_service";
import Button from "../components/common/Button";
import { add_to_cart, clear_cart } from "../services/cart_service";
import "./RestaurantPage.css";

function RestaurantPage() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [restaurant, set_restaurant] = useState(null);
    const [menu_items, set_menu_items] = useState([]);
    const [search_value, set_search_value] = useState("");
    const user = JSON.parse(localStorage.getItem("user") || "{}");

    const [added_alert, set_added_alert] = useState("");
    const [pending_item, set_pending_item] = useState(null);

    const [selectedCategory, setSelectedCategory] = useState("All");
const [selectedDietary, setSelectedDietary] = useState([]);

const CATEGORIES = ["All", "Appetizers", "Breakfast", "Main Course", "Soups", "Dessert", "Salads", "Drinks", "Alcoholic Beverages", "Sushi", "Combo"];
const DIETARY_OPTIONS = ["Vegan", "Gluten-Free", "Spicy", "Vegetarian", "Nut-Free", "Lactose-Free", "Special"];

    const handleLogout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        navigate("/login");
    };

    useEffect(() => {
        async function load_data() {
            try {
                if (id) localStorage.setItem("current_restaurant_id", id);
                const [r_data, p_data] = await Promise.all([
                    get_restaurant_by_id(id),
                    get_products_by_restaurant(id)
                ]);
                set_restaurant(r_data);
                set_menu_items(p_data);
            } catch (err) {
                console.error("Error loading data:", err);
            }
        }

        load_data();
    }, [id]);

    // Calculate if the restaurant is currently open based on openingHours string
    function checkIsRestaurantOpen(hoursString) {
        if (!hoursString || !hoursString.includes(" - ")) return false;
        
        const [openStr, closeStr] = hoursString.split(" - ");
        const toMinutes = (timeStr) => {
            const [h, m] = timeStr.split(":").map(Number);
            return h * 60 + m;
        };

        const now = new Date();
        const currentMinutes = now.getHours() * 60 + now.getMinutes();
        const openMinutes = toMinutes(openStr);
        const closeMinutes = toMinutes(closeStr);

        if (openMinutes > closeMinutes) {
            return currentMinutes >= openMinutes || currentMinutes <= closeMinutes;
        }
        return currentMinutes >= openMinutes && currentMinutes <= closeMinutes;
    }


    function handle_add_item(item) {
        const cart_items = JSON.parse(localStorage.getItem("cart_items") || "[]");

        if (
            cart_items.length > 0 &&
            String(cart_items[0].restaurantId) !== String(id)
        ) {
            set_pending_item(item);
            return;
        }

        add_to_cart({ ...item, restaurantId: id });

        set_added_alert(`✔ ${item.name} added to cart!`);
        setTimeout(() => set_added_alert(""), 2000);
    }

    function handle_product_deleted(productId) {
        set_menu_items(prevItems => prevItems.filter(item => String(item.id) !== String(productId)));
    }

    const filtered_menu = menu_items.filter(item => {
        const matchesSearch = item.name.toLowerCase().includes(search_value.toLowerCase());
        const matchesCategory = selectedCategory === "All" || item.category === selectedCategory;
        const matchesDietary = selectedDietary.length === 0 || 
                           selectedDietary.every(diet => item.dietaryInfo?.includes(diet));
    
        return matchesSearch && matchesCategory && matchesDietary;
    });

    if (!restaurant) return <div className="page">Loading...</div>;

    const isRestaurantOpen = checkIsRestaurantOpen(restaurant.openingHours);

    const isOwner = user.role === "restaurant_owner" && 
                    restaurant && 
                    String(restaurant.ownerId) === String(user.id);

    if (!restaurant) return <div className="page">Loading...</div>;

    return (
        <>
        {pending_item && (
    <div className="cart-modal-overlay">
        <div className="cart-modal-box">
            <h2>Start a new order?</h2>

            <p>
                Your cart contains items from another restaurant.
                Do you want to clear the cart and add this item instead?
            </p>

            <div className="cart-modal-actions">
                <Button variant="secondary" on_click={() => set_pending_item(null)}>
                    Cancel
                </Button>

                <Button
                    on_click={() => {
                        clear_cart();
                        add_to_cart({ ...pending_item, restaurantId: id });
                        set_added_alert(`✔ ${pending_item.name} added to cart!`);
                        set_pending_item(null);
                        setTimeout(() => set_added_alert(""), 2000);
                    }}
                >
                    Clear cart
                </Button>
            </div>
        </div>
    </div>
)}

{added_alert && (
    <div className="added-alert">
        {added_alert}
    </div>
)}
        <Navbar
            user={JSON.parse(localStorage.getItem("user"))}
            on_logout={handleLogout}
        />

            <main className="page">
                {/* Original Hero Section Kept */}
                <section className="home-hero">
                    <h1 className="home-hero-title">Food delivered near you</h1>
                    <p className="home-hero-text">Discover restaurants, dishes, and quick delivery options.</p>
                    
                    <div style={{ marginBottom: "20px" }}>
                        <SearchBar 
                            value={search_value}
                            on_change={(e) => set_search_value(e.target.value)}
                            on_clear={() => set_search_value("")}
                            placeholder="Search dishes in this restaurant..."
                        />
                    </div>

                </section>

                {/* Upgraded Restaurant Card Section */}
                <section className="wolt-restaurant-card">
                    <div className="card-image-container">
                        <img src={restaurant.imageUrl} alt={restaurant.name} />
                    </div>
                    
                    <div className="card-details">
                        <h1>{restaurant.name}</h1>
                        <p className="cuisine-text">{restaurant.cuisine}</p>
                        <div className="tags-container">
                            {restaurant.categories?.map((cat, i) => (
                                <span key={i} className="food-tag">{cat}</span>
                            ))}
                        </div>
                        <div className="meta-info">
                            <span>📍 {restaurant.address}</span>
                            <span>🕒 {restaurant.openingHours}</span>
                            <span>📞 {restaurant.phone}</span>
                        </div>
                    </div>
                </section>

                <div className="filter-section" style={{ marginTop: "20px" }}>
                    <div className="category-row">
                        {CATEGORIES.map(c => (
                            <div key={c} className={`category-pill ${selectedCategory === c ? "active" : ""}`} 
                                 onClick={() => setSelectedCategory(selectedCategory === c ? "All" : c)}>{c}</div>
                        ))}
                    </div>

                    <div className="dietary-row">
                        {DIETARY_OPTIONS.map(d => (
                            <div key={d} className={`dietary-pill-small ${selectedDietary.includes(d) ? "active" : ""}`} 
                                 onClick={() => setSelectedDietary(prev => prev.includes(d) ? prev.filter(i => i !== d) : [...prev, d])}>{d}</div>
                        ))}
                    </div>
                </div>


                <h2 className="section-title">Menu</h2>
                
                {isOwner && (
                    <div className="restaurant-card-wrapper" style={{ marginBottom: "20px" }}>
                        <div className="add-card restaurant-card" onClick={() => navigate(`/restaurants/${id}/add-product`)}>
                            <div className="plus-icon">+</div>
                            <p className="restaurant-card-title">Add New Product</p>
                        </div>
                    </div>
                )}

                <MenuList 
                    items={filtered_menu}
                    on_add_to_cart={handle_add_item}
                    on_delete={handle_product_deleted} 
                    isOwner={isOwner} 
                    isRestaurantOpen={isRestaurantOpen}
                />
            </main>
        </>
    );
}

export default RestaurantPage;