import React, { useState, useEffect } from "react";
import { View, Text, FlatList, ActivityIndicator } from "react-native";
import { useTheme } from "../../context/ThemeContext";
import api_request from "../../services/api";
import styles from "./RestaurantsScreen.styles";

export default function RestaurantsScreen() {
    const [restaurants, set_restaurants] = useState([]);
    const [loading, set_loading] = useState(true);
    const { colors } = useTheme();

    useEffect(() => {
        async function fetch_restaurants() {
            try {
                const data = await api_request("/restaurants");
                set_restaurants(data);
            } catch (error) {
                console.error("Error loading restaurants:", error);
            } finally {
                set_loading(false);
            }
        }
        fetch_restaurants();
    }, []);

    if (loading) return <ActivityIndicator size="large" />;

    return (
        <View style={[styles.container, { backgroundColor: colors.background }]}>
            <Text style={[styles.title, { color: colors.text }]}>Restaurants</Text>
            <FlatList
                data={restaurants}
                keyExtractor={(item) => item.id.toString()}
                renderItem={({ item }) => (
                    <View style={[styles.restaurant_card, { backgroundColor: colors.surface, borderColor: colors.border }]}>
                        <Text style={[styles.name, { color: colors.text }]}>{item.name}</Text>
                        <Text style={{ color: colors.text_muted }}>{item.description}</Text>
                    </View>
                )}
            />
        </View>
    );
}