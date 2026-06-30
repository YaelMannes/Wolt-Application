import React from "react";
import { View, TouchableOpacity, Text } from "react-native";
import AppInput from "./AppInput";
import { getDynamicStyles } from "./SearchBar.styles";
import { useTheme } from "../../context/ThemeContext";

export default function SearchBar({ value, on_change, on_search, placeholder }) {
    const { colors, isDark } = useTheme();
    const styles = getDynamicStyles(colors, isDark);

    return (
        <View style={styles.container}>
            <AppInput 
                style={styles.inputField} 
                value={value} 
                onChangeText={on_change} 
                placeholder={placeholder} 
            />
        </View>
    );
}