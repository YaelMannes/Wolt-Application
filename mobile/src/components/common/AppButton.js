import React from "react";
import { Pressable, Text } from "react-native";
import styles from "./AppButton.styles";

export default function AppButton({ title, onPress, disabled = false, variant = "primary" }) {
    const button_styles = [
        styles.button,
        variant === "secondary" && styles.secondary_button,
        disabled && styles.disabled_button
    ];

    const text_styles = [
        styles.text,
        variant === "secondary" && styles.secondary_text,
        disabled && styles.disabled_text
    ];

    return (
        <Pressable style={button_styles} onPress={onPress} disabled={disabled}>
            <Text style={text_styles}>{title}</Text>
        </Pressable>
    );
}
