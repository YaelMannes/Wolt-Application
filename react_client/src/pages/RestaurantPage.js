import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Navbar from "../components/common/Navbar";
import SearchBar from "../components/common/SearchBar";
import MenuList from "../components/menu/MenuList";
import { get_restaurant_by_id } from "../services/restaurants_service";
import { get_products_by_restaurant } from "../services/products_service";
import "./RestaurantPage.css";

// RestaurantPage: Displays detailed restaurant info and menu with consistent Home Page design.
function RestaurantPage() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [restaurant, set_restaurant] = useState(null);
    const [menu_items, set_menu_items] = useState([]);

    useEffect(() => {
        load_data();
    }, [id]);

    async function load_data() {
        try {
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

    function handle_product_deleted(productId) {
        set_menu_items(prevItems => prevItems.filter(item => item.id !== productId));
    }

    if (!restaurant) return <div className="page">Loading...</div>;

    return (
        <>
            <Navbar user={localStorage.getItem("token") ? { display_name: "User" } : null} />

            <main className="page">
                {/* Home Page Hero Section */}
                <section className="home-hero">
                    <h1 className="home-hero-title">Food delivered near you</h1>
                    <p className="home-hero-text">Discover restaurants, dishes, and quick delivery options.</p>
                    <SearchBar />
                </section>

                {/* Restaurant Detail Card */}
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
                
                {/* Identical Add Product Button using Home Page classes */}
                {localStorage.getItem("token") && (
                    <div className="restaurant-card-wrapper" style={{ marginBottom: "20px" }}>
                        <div 
                            className="add-card restaurant-card" 
                            onClick={() => navigate(`/restaurants/${id}/add-product`)}
                        >
                            <div className="plus-icon">+</div>
                            <p className="restaurant-card-title">Add New Product</p>
                        </div>
                    </div>
                )}

                <div className="menu-grid">
                    <MenuList items={menu_items} on_delete={handle_product_deleted} />
                </div>
            </main>
        </>
    );
}

export default RestaurantPage;