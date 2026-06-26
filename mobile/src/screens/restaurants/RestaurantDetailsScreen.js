import React, { useEffect, useState } from "react";
import { View, Text, Image, ScrollView, ActivityIndicator, TouchableOpacity } from "react-native";
import { useRoute } from "@react-navigation/native";
import { get_restaurant_by_id } from "../../services/restaurants_service";
import { get_products_by_restaurant } from "../../services/products_service";
import ProductCard from "../../components/products/ProductCard";
import SearchBar from "../../components/common/SearchBar";
import { useAuth } from "../../context/AuthContext";
import styles from "./RestaurantDetailsScreen.styles";

export default function RestaurantPage() {
    const route = useRoute();
    const { id } = route.params;

    const CATEGORIES = ["All", "Appetizers", "Breakfast", "Main Course", "Soups", "Dessert", "Salads", "Drinks", "Alcoholic Beverages", "Sushi", "Combo"];
    const DIETARY_OPTIONS = ["Vegan", "Gluten-Free", "Spicy", "Vegetarian", "Nut-Free", "Lactose-Free", "Special"];
    
    const [restaurant, set_restaurant] = useState(null);
    const [menu_items, set_menu_items] = useState([]);
    const [loading, set_loading] = useState(true);
    const [searchText, setSearchText] = useState("");
    const [filteredMenu, setFilteredMenu] = useState([]);

    const [selectedCategory, setSelectedCategory] = useState("All");
    const [selectedDietary, setSelectedDietary] = useState([]);

    const { user } = useAuth();
    const isLoggedIn = !!user;
    
    const checkIsRestaurantOpen = (hours) => {
        if (!hours || !hours.includes(" - ")) {
            return false;
        }

        const [openStr, closeStr] = hours.split(" - ");
        const toMinutes = (t) => { const [h, m] = t.split(":").map(Number); return h * 60 + m; };
        const now = new Date();
        const current = now.getHours() * 60 + now.getMinutes();
        const open = toMinutes(openStr);
        const close = toMinutes(closeStr);
        return open > close ? (current >= open || current <= close) : (current >= open && current <= close);
    };

    const isRestaurantOpen = restaurant ? checkIsRestaurantOpen(restaurant.openingHours) : false;

    useEffect(() => {
        async function load_data() {
            try {
                const [r_data, p_data] = await Promise.all([
                    get_restaurant_by_id(id),
                    get_products_by_restaurant(id)
                ]);

                set_restaurant(r_data);
                set_menu_items(Array.isArray(p_data) ? p_data : []);
            } catch (err) {
                console.error("Error loading data:", err);
            } finally {
                set_loading(false);
            }
        }
        if (id) load_data();
    }, [id]);

    useEffect(() => {
        if (menu_items.length === 0) {
            setFilteredMenu([]);
            return;
        }

        let filtered = [...menu_items];

        if (searchText) {
            filtered = filtered.filter(item => item.name?.toLowerCase().includes(searchText.toLowerCase()));
        }
        if (selectedCategory !== "All") {
            filtered = filtered.filter(item => item.category === selectedCategory);
        }
        if (selectedDietary.length > 0) {
            filtered = filtered.filter(item => 
                Array.isArray(item.dietaryInfo) && selectedDietary.every(d => item.dietaryInfo.includes(d))
            );
        }

        setFilteredMenu(filtered);
    }, [searchText, selectedCategory, selectedDietary, menu_items]);

    const handleMenuSearch = (text) => {
        setSearchText(text);
        const filtered = menu_items.filter(item => 
            item.name.toLowerCase().includes(text.toLowerCase())
        );
        setFilteredMenu(filtered);
    };

    if (loading) {
        return <ActivityIndicator size="large" color="#00c2e8" style={{flex: 1}} />;
    }

    if (!restaurant) {
        return (
            <View style={{flex: 1, justifyContent: 'center', alignItems: 'center'}}>
                <Text>Restaurant not found.</Text>
            </View>
        );
    }

    return (
        <ScrollView style={styles.container}>
            <View style={styles.woltRestaurantCard}>
                <View style={styles.cardImageContainer}>
                    {restaurant.imageUrl && (
                        <Image source={{ uri: restaurant.imageUrl }} style={styles.cardImage} />
                    )}
                </View>
                
                <View style={styles.cardDetails}>
                    <Text style={styles.title}>{restaurant.name}</Text>
                    <Text style={styles.cuisineText}>{restaurant.cuisine}</Text>
                    
                    <View style={styles.tagsContainer}>
                        {restaurant.categories?.map((cat, i) => (
                            <View key={i} style={styles.foodTag}>
                                <Text style={styles.tagText}>{cat}</Text>
                            </View>
                        ))}
                    </View>

                    <View style={styles.metaInfo}>
                        <Text style={styles.metaText}>📍 {restaurant.address}</Text>
                        <Text style={styles.metaText}>🕒 {restaurant.openingHours}</Text>
                        <Text style={styles.metaText}>📞 {restaurant.phone}</Text>
                    </View>
                </View>
            </View>

            <SearchBar 
                placeholder="Search menu products" 
                value={searchText}
                on_change={handleMenuSearch}
                on_search={() => {}} 
            />

            <View style={styles.filterSection}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.categoryRow}>
            {CATEGORIES.map(c => (
                <TouchableOpacity 
                    key={c} 
                    style={[styles.categoryPill, selectedCategory === c && styles.activePill]} 
                    onPress={() => setSelectedCategory(selectedCategory === c ? "All" : c)}
                >
                    <Text style={selectedCategory === c ? styles.activePillText : styles.pillText}>{c}</Text>
                </TouchableOpacity>
            ))}
        </ScrollView>

        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.dietaryRow}>
                {DIETARY_OPTIONS.map(d => (
                    <TouchableOpacity 
                        key={d} 
                        style={[styles.dietaryPill, selectedDietary.includes(d) && styles.activeDietary]} 
                        onPress={() => setSelectedDietary(prev => prev.includes(d) ? prev.filter(i => i !== d) : [...prev, d])}
                    >
                        <Text style={selectedDietary.includes(d) ? styles.activePillText : styles.pillText}>{d}</Text>
                    </TouchableOpacity>
                ))}
            </ScrollView>
        </View>

            <Text style={styles.sectionTitle}>Menu</Text>

            {/* Add new product (only for restaurant owners*/}
            {user?.role === "restaurant_owner" && user?.id === restaurant?.ownerId && (
                <TouchableOpacity 
                    style={styles.addCard} 
                    onPress={() => navigation.navigate("AddProduct", { restaurantId: id })}
                >
                    <Text style={styles.plusIcon}>+</Text>
                    <Text style={styles.addCardText}>Add New Product</Text>
                </TouchableOpacity>
            )}

            {filteredMenu && filteredMenu.length > 0 ? (
                filteredMenu.map((item) => (
                    <ProductCard
                        key={item._id || item.id} 
                        item={item} 
                        on_add_to_cart={(product) => console.log("Added to cart:", product)} 
                        isLoggedIn={isLoggedIn}
                        isRestaurantOpen={isRestaurantOpen}
                    />
                ))
            ) : (
                <Text style={{ textAlign: 'center', padding: 20 }}>No items found.</Text>
            )}
        </ScrollView>
    );
}