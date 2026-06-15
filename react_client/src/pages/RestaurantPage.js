import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Navbar from "../components/common/Navbar";
import SearchBar from "../components/common/SearchBar";
import MenuList from "../components/menu/MenuList";
import { get_restaurant_by_id } from "../services/restaurants_service";
import { get_products_by_restaurant } from "../services/products_service";
import { add_to_cart } from "../services/cart_service";
import "./RestaurantPage.css";

function RestaurantPage() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [restaurant, set_restaurant] = useState(null);
    const [menu_items, set_menu_items] = useState([]);
    const [search_value, set_search_value] = useState("");
    const user = JSON.parse(localStorage.getItem("user") || "{}");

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

    function handle_product_deleted(productId) {
        set_menu_items(prevItems => prevItems.filter(item => String(item.id) !== String(productId)));
    }

    const filtered_menu = menu_items.filter(item => 
        item.name.toLowerCase().includes(search_value.toLowerCase())
    );

    const isOwner = user.role === "restaurant_owner" && 
                    restaurant && 
                    String(restaurant.ownerId) === String(user.id);

    if (!restaurant) return <div className="page">Loading...</div>;

    return (
        <>
            <Navbar 
                user={localStorage.getItem("token") ? { display_name: "User" } : null} 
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
                    on_add_to_cart={(item) => add_to_cart({ ...item, restaurantId: id })}
                    on_delete={handle_product_deleted} 
                    isOwner={isOwner} 
                />
            </main>
        </>
    );
}

export default RestaurantPage;