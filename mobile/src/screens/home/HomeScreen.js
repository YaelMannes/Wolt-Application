import React from "react";
import { View, Text } from "react-native";
import AppInput from "../../components/common/AppInput";
import styles from "./HomeScreen.styles";

export default function HomeScreen() {
    return (
        <View style={styles.container}>
            <View style={styles.header_card}>
                <Text style={styles.greeting}>Hello 👋</Text>
                <Text style={styles.title}>What would you like to eat?</Text>
                <AppInput placeholder="Search restaurants or dishes" />
            </View>

            <View style={styles.section}>
                <Text style={styles.section_title}>Popular near you</Text>
                <Text style={styles.todo_text}>TODO: Build this screen according to Exercise 5 requirements.</Text>
            </View>
        </View>
    );
}
