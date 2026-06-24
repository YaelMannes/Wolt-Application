import React from "react";
import { View, Text } from "react-native";
import styles from "./OrdersScreen.styles";

export default function OrdersScreen() {
    return (
        <View style={styles.container}>
            <Text style={styles.title}>Orders</Text>
            <View style={styles.card}>
                <Text style={styles.card_title}>No orders yet</Text>
                <Text style={styles.card_text}>TODO: Build this screen according to Exercise 5 requirements.</Text>
            </View>
        </View>
    );
}
