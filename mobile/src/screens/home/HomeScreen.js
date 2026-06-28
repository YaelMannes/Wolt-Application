import React, { useState, useEffect, useCallback  } from "react";
import { View, Text, ActivityIndicator, StatusBar, ScrollView, TouchableOpacity } from "react-native";
import SearchBar from "../../components/common/SearchBar";
import RestaurantList from "../../components/restaurants/RestaurantList";
import { get_restaurants } from "../../services/restaurants_service";
import { useNavigation, useFocusEffect } from "@react-navigation/native";
import { useAuth } from "../../context/AuthContext";
import styles from "./HomeScreen.styles";

export default function HomeScreen() {
    const navigation = useNavigation();
    const [restaurants, set_restaurants] = useState([]);
    const [loading, set_loading] = useState(true);
    const [searchText, setSearchText] = useState("");
    
    // Filtering states
    const [selectedCuisine, setSelectedCuisine] = useState("All");
    const [selectedDietary, setSelectedDietary] = useState([]);
    
    const cuisines = ["All", "Italian", "Asian", "Burger", "Mexican", "Middle Eastern", "Fast Food", "Fine Dining", "Cafe", "Pub"];
    const dietaryOptions = ["Kosher", "Vegan", "Gluten-Free", "Spicy", "Vegetarian", "Nut-Free", "Lactose-Free"];
    
    // User object
    const { user } = useAuth(); 

    useFocusEffect(
        useCallback(() => {
            load_restaurants();
        }, [])
    );

    async function load_restaurants() {
        try {
            const data = await get_restaurants();
            set_restaurants(data?.data || data?.restaurants || data || []);
        } catch (err) {
            console.error("Failed to load:", err);
        } finally {
            set_loading(false);
        }
    }

    // Smart combined filtering logic
    const displayedRestaurants = restaurants.filter((r) => {
        const matchesSearch = r.name.toLowerCase().includes(searchText.toLowerCase());
        const matchesCuisine = selectedCuisine === "All" || r.cuisine === selectedCuisine;
        const matchesDietary = selectedDietary.every(diet => r.categories?.includes(diet));
        return matchesSearch && matchesCuisine && matchesDietary;
    });

    return (
        <View style={styles.container}>
            <StatusBar barStyle="light-content" />
            
            <View>
                <View style={styles.header_card}>
                    <Text style={styles.greeting}>Hello 👋</Text>
                    <Text style={styles.title}>Food delivered near you</Text>
                    <SearchBar placeholder="Search restaurants" value={searchText} on_change={setSearchText} />
                </View>

                {/* Cuisine categories filter */}
                <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.categoryRow}>
                    {cuisines.map(c => (
                        <TouchableOpacity key={c} onPress={() => setSelectedCuisine(c === selectedCuisine ? "All" : c)} 
                            style={[styles.categoryPill, selectedCuisine === c && styles.activePill]}>
                            <Text style={selectedCuisine === c ? styles.activeText : styles.pillText}>{c}</Text>
                        </TouchableOpacity>
                    ))}
                </ScrollView>

                {/* Dietary preferences filter */}
                <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.dietaryRow}>
                    {dietaryOptions.map(d => (
                        <TouchableOpacity key={d} onPress={() => setSelectedDietary(prev => prev.includes(d) ? prev.filter(i => i !== d) : [...prev, d])}
                            style={[styles.dietaryPill, selectedDietary.includes(d) && styles.activeDietary]}>
                            <Text style={selectedDietary.includes(d) ? styles.activeText : styles.pillText}>{d}</Text>
                        </TouchableOpacity>
                    ))}
                </ScrollView>

                {/* Add New Restaurant card (only for owners) */}
                {user?.role === "restaurant_owner" && (
                    <TouchableOpacity 
                        style={styles.addCard} 
                        onPress={() => navigation.navigate("AddRestaurant", { ownerId: user.id })}
                    >
                        <Text style={styles.plusIcon}>+</Text>
                        <Text style={styles.addCardText}>Add New Restaurant</Text>
                    </TouchableOpacity>
                )}
            </View>
            <View style={{ flex: 1 }}>
                {loading ? (
                            <ActivityIndicator size="large" /> 
                ) : (
                    <RestaurantList 
                        restaurants={displayedRestaurants} 
                        user={user}
                        userLocation={user?.geolocation} 
                        onDelete={load_restaurants}
                        contentContainerStyle={{ paddingBottom: 150 }}
                    />
                )}
                <View style={styles.footer_background} />
            </View>
        </View>
    );
}