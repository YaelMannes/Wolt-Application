import React from "react";
import { View, Text } from "react-native";
import styles from "./ProductCard.styles";

export default function ProductCard({ product }) {
    return (
        <View style={styles.card}>
            <View style={styles.details}>
                <Text style={styles.title}>{product.name}</Text>
                <Text style={styles.description}>{product.description}</Text>
            </View>
            <Text style={styles.price}>{product.price} ₪</Text>
        </View>
    );
}
