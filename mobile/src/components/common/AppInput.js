import React from "react";
import { TextInput, StyleSheet } from "react-native";

export default function AppInput(props) {
    return (
        <TextInput
            style={styles.input}
            placeholderTextColor="#888"
            {...props}
        />
    );
}

const styles = StyleSheet.create({
    input: {
        borderWidth: 1,
        borderColor: "#ddd",
        borderRadius: 12,
        padding: 12,
        marginVertical: 8,
        backgroundColor: "white"
    }
});
