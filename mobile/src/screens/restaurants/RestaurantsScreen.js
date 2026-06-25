import React, { useState, useEffect } from "react";
import { View, Text, FlatList, ActivityIndicator } from "react-native";
import api_request from "../../services/api";
import styles from "./RestaurantsScreen.styles";

export default function RestaurantsScreen() {
    const [restaurants, set_restaurants] = useState([]);
    const [loading, set_loading] = useState(true);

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
        <View style={styles.container}>
            <Text style={styles.title}>Restaurants</Text>
            <FlatList
                data={restaurants}
                keyExtractor={(item) => item.id.toString()}
                renderItem={({ item }) => (
                    <View style={styles.restaurant_card}>
                        <Text style={styles.name}>{item.name}</Text>
                        <Text>{item.description}</Text>
                    </View>
                )}
            />
        </View>
    );
}