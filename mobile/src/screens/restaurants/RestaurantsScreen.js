import React from "react";
import { View, Text } from "react-native";
import styles from "./RestaurantsScreen.styles";

export default function RestaurantsScreen() {
    return (
        <View style={styles.container}>
            <Text style={styles.title}>Restaurants</Text>
            <Text style={styles.subtitle}>Find places around you and browse their menus.</Text>
            <View style={styles.todo_card}>
                <Text style={styles.todo_text}>TODO: Build this screen according to Exercise 5 requirements.</Text>
            </View>
        </View>
    );
}
