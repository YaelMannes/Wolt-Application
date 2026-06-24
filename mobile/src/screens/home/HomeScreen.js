import React, { useState, useEffect } from "react";
import { View, Text, ActivityIndicator } from "react-native";
import AppInput from "../../components/common/AppInput";
import RestaurantList from "../../components/restaurants/RestaurantList";
import { get_restaurants } from "../../services/restaurants_service";
import styles from "./HomeScreen.styles";

export default function HomeScreen() {
    const [restaurants, set_restaurants] = useState([]);
    const [loading, set_loading] = useState(true);

    // Fetch data from server on component mount
    useEffect(() => {
        load_restaurants();
    }, []);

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

    return (
        <View style={styles.container}>
            <View style={styles.header_card}>
                <Text style={styles.greeting}>Hello 👋</Text>
                <Text style={styles.title}>What would you like to eat?</Text>
                <AppInput placeholder="Search restaurants or dishes" />
            </View>
            <View style={[styles.section, { flex: 1, paddingBottom: 100 }]}>
                <Text style={styles.section_title}>Popular near you</Text>
                
                {loading ? (
                    <ActivityIndicator size="small" />
                ) : (
                    <RestaurantList restaurants={restaurants} />
                )}
            </View>
        </View>
    );
}