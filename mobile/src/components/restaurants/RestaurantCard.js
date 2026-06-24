import React from "react";
import { View, Text } from "react-native";
import styles from "./RestaurantCard.styles";

export default function RestaurantCard({ restaurant }) {
    return (
        <View style={styles.card}>
            <View style={styles.image_placeholder}>
                <Text style={styles.image_text}>{restaurant.name?.charAt(0) || "W"}</Text>
            </View>
            <View style={styles.content}>
                <Text style={styles.title}>{restaurant.name}</Text>
                <Text style={styles.description}>{restaurant.description}</Text>
                <Text style={styles.address}>{restaurant.address}</Text>
            </View>
        </View>
    );
}
