import React from "react";
import { View, Text } from "react-native";
import styles from "./ProductsScreen.styles";
import { useTheme } from "../../context/ThemeContext";

export default function ProductsScreen() {
    const { colors } = useTheme();
    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <Text style={styles.title}>Menu</Text>
                <Text style={styles.subtitle}>Choose dishes and add them to your cart.</Text>
            </View>
            <View style={styles.todo_card}>
                <Text style={styles.todo_text}>TODO: Build this screen according to Exercise 5 requirements.</Text>
            </View>
        </View>
    );
}
