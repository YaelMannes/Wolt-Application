import React from "react";
import { View, Text } from "react-native";
import styles from "./RestaurantDetailsScreen.styles";

export default function RestaurantDetailsScreen() {
    return (
        <View style={styles.container}>
            <View style={styles.hero}>
                <Text style={styles.hero_text}>W</Text>
            </View>
            <Text style={styles.title}>Restaurant Details</Text>
            <Text style={styles.subtitle}>TODO: Build this screen according to Exercise 5 requirements.</Text>
        </View>
    );
}
