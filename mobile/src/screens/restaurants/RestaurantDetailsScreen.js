import React, { useEffect, useState } from "react";
import { View, Text, Image, ScrollView, ActivityIndicator } from "react-native";
import { useRoute } from "@react-navigation/native";
import { get_restaurant_by_id } from "../../services/restaurants_service";
import { get_products_by_restaurant } from "../../services/products_service";
import ProductCard from "../../components/products/ProductCard";
import SearchBar from "../../components/common/SearchBar";
import styles from "./RestaurantDetailsScreen.styles";

export default function RestaurantPage() {
    const route = useRoute();
    const { id } = route.params;
    
    const [restaurant, set_restaurant] = useState(null);
    const [menu_items, set_menu_items] = useState([]);
    const [loading, set_loading] = useState(true);
    const [searchText, setSearchText] = useState("");
    const [filteredMenu, setFilteredMenu] = useState([]);

    useEffect(() => {
        async function load_data() {
            try {
                const [r_data, p_data] = await Promise.all([
                    get_restaurant_by_id(id),
                    get_products_by_restaurant(id)
                ]);

                set_restaurant(r_data);
                set_menu_items(Array.isArray(p_data) ? p_data : []);
                setFilteredMenu(Array.isArray(p_data) ? p_data : []);
            } catch (err) {
                console.error("Error loading data:", err);
            } finally {
                set_loading(false);
            }
        }
        if (id) load_data();
    }, [id]);

    const handleMenuSearch = (text) => {
        setSearchText(text);
        const filtered = menu_items.filter(item => 
            item.name.toLowerCase().includes(text.toLowerCase())
        );
        setFilteredMenu(filtered);
    };

    if (loading) {
        return <ActivityIndicator size="large" color="#009de0" style={{flex: 1}} />;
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

            <Text style={styles.sectionTitle}>Menu</Text>

            {filteredMenu && filteredMenu.length > 0 ? (
                filteredMenu.map((item) => (
                    <ProductCard
                        key={item._id || item.id} 
                        item={item} 
                        on_add_to_cart={(product) => console.log("Added to cart:", product)} 
                    />
                ))
            ) : (
                <Text style={{ textAlign: 'center', padding: 20 }}>No items found.</Text>
            )}
        </ScrollView>
    );
}