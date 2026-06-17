import React from "react";
import { View, Text, StyleSheet } from "react-native";

export default function RestaurantDetailsScreen() {
    return (
        <View style={styles.container}>
            <Text style={styles.title}>Restaurant Details</Text>
            <Text>TODO: Build this screen according to Exercise 5 requirements.</Text>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, padding: 20, backgroundColor: "#f7f7f7" },
    title: { fontSize: 24, fontWeight: "700", marginBottom: 16 }
});
