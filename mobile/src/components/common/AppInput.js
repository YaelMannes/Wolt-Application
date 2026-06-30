import React from "react";
import { TextInput } from "react-native";
import styles from "./AppInput.styles";
import { useTheme } from "../../context/ThemeContext"; // ודאי שהנתיב ל-Context שלך נכון

export default function AppInput({ style, ...props }) {
    const { colors } = useTheme(); // משיכת הצבעים הדינמיים מה-Context

    return (
        <TextInput
            style={[ styles.input, { backgroundColor: colors.surface, borderColor: colors.border, color: colors.text }, style]}
            placeholderTextColor="#98a2b3"
            {...props}
        />
    );
}