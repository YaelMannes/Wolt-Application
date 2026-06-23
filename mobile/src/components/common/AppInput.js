import React from "react";
import { TextInput } from "react-native";
import styles from "./AppInput.styles";

export default function AppInput({ style, ...props }) {
    return (
        <TextInput
            style={[styles.input, style]}
            placeholderTextColor="#98a2b3"
            {...props}
        />
    );
}
