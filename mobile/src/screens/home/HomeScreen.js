import React, { useState, useEffect } from "react";
import { View, Text, ActivityIndicator, StatusBar } from "react-native";
import SearchBar from "../../components/common/SearchBar";
import RestaurantList from "../../components/restaurants/RestaurantList";
import { get_restaurants } from "../../services/restaurants_service";
import styles from "./HomeScreen.styles";

export default function HomeScreen() {
    const [restaurants, set_restaurants] = useState([]);
    const [filteredRestaurants, setFilteredRestaurants] = useState([]);
    const [loading, set_loading] = useState(true);
    const [searchText, setSearchText] = useState("");

    // Fetch data from server on component mount
    useEffect(() => {
        load_restaurants();
    }, []);

    const handleSearch = (text) => {
        setSearchText(text);
        if (text === "") {
            setFilteredRestaurants(restaurants);
        } else {
            const filtered = restaurants.filter(item => 
                item.name.toLowerCase().includes(text.toLowerCase())
            );
            setFilteredRestaurants(filtered);
        }
    };

    async function load_restaurants() {
        try {
            const data = await get_restaurants();
            const list = data?.data || data?.restaurants || data || [];
            set_restaurants(list);
            setFilteredRestaurants(list);            
        } catch (err) {
            console.error("Failed to load:", err);
        } finally {
            set_loading(false);
        }
    }

    return (
        <View style={styles.container}>
            <View style={styles.header_card}>
                <Text style={styles.greeting}>Hello 👋</Text>
                <Text style={styles.title}>Food delivered near you</Text>
                <SearchBar 
                    placeholder="Search restaurants" 
                    value={searchText}
                    on_change={handleSearch}
                    on_search={() => console.log("Searching...")}
                />          
            </View>
            <StatusBar barStyle="dark-content" />
            <View style={[styles.section, { flex: 1, paddingBottom: 100 }]}>
                <Text style={styles.section_title}>Popular near you</Text>
                
                {loading ? (
                    <ActivityIndicator size="small" />
                ) : (
                    <RestaurantList restaurants={filteredRestaurants} />
                )}
            </View>
        </View>
    );
}