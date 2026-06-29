import React, { useState, useCallback  } from "react";
import { View, Text, ActivityIndicator, StatusBar, ScrollView, TouchableOpacity } from "react-native";
import SearchBar from "../../components/common/SearchBar";
import RestaurantList from "../../components/restaurants/RestaurantList";
import { get_restaurants } from "../../services/restaurants_service";
import { useNavigation, useFocusEffect } from "@react-navigation/native";
import { useAuth } from "../../context/AuthContext";
import { useTheme } from "../../context/ThemeContext";
import styles from "./HomeScreen.styles";

export default function HomeScreen() {
    const navigation = useNavigation();
    const { colors, isDark } = useTheme();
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
        <View style={[styles.container, { backgroundColor: colors.background }]}>
            <StatusBar barStyle={isDark ? "light-content" : "dark-content"} />
            
            <View>
                <View style={[styles.header_card, { backgroundColor: colors.surface }]}>
                    <Text style={[styles.greeting, { color: colors.text_muted }]}>Hello 👋</Text>
                    <Text style={[styles.title, { color: colors.text }]}>Food delivered near you</Text>
                    <SearchBar placeholder="Search restaurants" value={searchText} on_change={setSearchText} />
                </View>

                {/* Cuisine categories filter */}
                <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.categoryRow}>
                    {cuisines.map(c => (
                        <TouchableOpacity 
                            key={c} 
                            onPress={() => setSelectedCuisine(c === selectedCuisine ? "All" : c)} 
                            style={[
                                styles.categoryPill, 
                                { backgroundColor: selectedCuisine === c ? colors.primary : colors.surface },
                                selectedCuisine === c && styles.activePill
                            ]}
                        >
                            <Text style={[selectedCuisine === c ? styles.activeText : { color: colors.text }]}>{c}</Text>
                        </TouchableOpacity>
                    ))}
                </ScrollView>

                {/* Dietary preferences filter */}
                <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.dietaryRow}>
                    {dietaryOptions.map(d => (
                        <TouchableOpacity 
                            key={d} 
                            onPress={() => setSelectedDietary(prev => prev.includes(d) ? prev.filter(i => i !== d) : [...prev, d])}
                            style={[
                                styles.dietaryPill, 
                                { backgroundColor: selectedDietary.includes(d) ? colors.primary : colors.surface },
                                selectedDietary.includes(d) && styles.activeDietary
                            ]}
                        >
                            <Text style={[selectedDietary.includes(d) ? styles.activeText : { color: colors.text }]}>{d}</Text>
                        </TouchableOpacity>
                    ))}
                </ScrollView>

                {/* Add New Restaurant card */}
                {user?.role === "restaurant_owner" && (
                    <TouchableOpacity 
                        style={[styles.addCard, { backgroundColor: colors.surface }]} 
                        onPress={() => navigation.navigate("AddRestaurant", { ownerId: user.id })}
                    >
                        <Text style={[styles.plusIcon, { color: colors.primary }]}>+</Text>
                        <Text style={[styles.addCardText, { color: colors.text }]}>Add New Restaurant</Text>
                    </TouchableOpacity>
                )}
            </View>

            <View style={{ flex: 1 }}>
                {loading ? (
                    <ActivityIndicator size="large" color={colors.primary} /> 
                ) : (
                    <RestaurantList 
                        restaurants={displayedRestaurants} 
                        user={user}
                        userLocation={user?.geolocation} 
                        onDelete={load_restaurants}
                        contentContainerStyle={{ paddingBottom: 150 }}
                    />
                )}
            </View>
        </View>
    );
}