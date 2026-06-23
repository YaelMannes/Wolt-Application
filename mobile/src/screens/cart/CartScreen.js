import React from "react";
import { View, Text } from "react-native";
import styles from "./CartScreen.styles";

export default function CartScreen() {
    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <Text style={styles.title}>Cart</Text>
                <Text style={styles.subtitle}>Review your items before checkout.</Text>
            </View>
            <View style={styles.empty_card}>
                <Text style={styles.empty_title}>Your cart is empty</Text>
                <Text style={styles.empty_text}>TODO: Build this screen according to Exercise 5 requirements.</Text>
            </View>
        </View>
    );
}
