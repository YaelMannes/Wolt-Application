import React from "react";
import { TextInput } from "react-native";
import styles from "./AppInput.styles";
import { useTheme } from "../../context/ThemeContext";

export default function AppInput({ style, ...props }) {
    const { colors } = useTheme();

    return (
        <TextInput
            style={[ styles.input, { backgroundColor: colors.surface, borderColor: colors.border, color: colors.text }, style]}
            placeholderTextColor="#98a2b3"
            {...props}
        />
    );
}