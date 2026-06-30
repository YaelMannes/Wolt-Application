import React from "react";
import { View, Text, StatusBar, SafeAreaView } from "react-native";
import styles from "./ProductsScreen.styles";
import { useTheme } from "../../context/ThemeContext";

export default function ProductsScreen() {
    const { colors, isDark } = useTheme();
    return (
        <SafeAreaView style={{ flex: 1, backgroundColor: colors.background }}>
            <StatusBar barStyle={isDark ? "light-content" : "dark-content"} backgroundColor={colors.background} />
            <View style={[styles.container, { backgroundColor: colors.background }]}>
                <View style={[styles.header, { backgroundColor: colors.surface, borderBottomColor: colors.border }]}>
                    <Text style={[styles.title, { color: colors.text }]}>Menu</Text>
                    <Text style={[styles.subtitle, { color: colors.text_muted }]}>Choose dishes and add them to your cart.</Text>
                </View>
                <View style={[styles.todo_card, { backgroundColor: colors.surface, borderColor: colors.border }]}>
                    <Text style={[styles.todo_text, { color: colors.text_muted }]}>TODO: Build this screen according to Exercise 5 requirements.</Text>
                </View>
            </View>
        </SafeAreaView>
    );
}
