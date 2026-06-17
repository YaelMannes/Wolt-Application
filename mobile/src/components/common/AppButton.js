import React from "react";
import { Pressable, Text, StyleSheet } from "react-native";

export default function AppButton({ title, onPress }) {
    return (
        <Pressable style={styles.button} onPress={onPress}>
            <Text style={styles.text}>{title}</Text>
        </Pressable>
    );
}

const styles = StyleSheet.create({
    button: {
        backgroundColor: "#00c2e8",
        padding: 14,
        borderRadius: 12,
        alignItems: "center",
        marginVertical: 8
    },
    text: {
        color: "white",
        fontWeight: "700"
    }
});
