import React from "react";
import { View, Text, StyleSheet } from "react-native";

export default function RestaurantCard({ restaurant }) {
    return (
        <View style={styles.card}>
            <Text style={styles.title}>{restaurant.name}</Text>
            <Text>{restaurant.description}</Text>
            <Text>{restaurant.address}</Text>
        </View>
    );
}

const styles = StyleSheet.create({
    card: {
        backgroundColor: "white",
        padding: 16,
        borderRadius: 16,
        marginBottom: 12
    },
    title: {
        fontSize: 18,
        fontWeight: "700"
    }
});
