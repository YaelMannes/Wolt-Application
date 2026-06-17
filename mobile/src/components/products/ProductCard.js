import React from "react";
import { View, Text, StyleSheet } from "react-native";

export default function ProductCard({ product }) {
    return (
        <View style={styles.card}>
            <Text style={styles.title}>{product.name}</Text>
            <Text>{product.description}</Text>
            <Text>{product.price} ₪</Text>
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
        fontSize: 16,
        fontWeight: "700"
    }
});
