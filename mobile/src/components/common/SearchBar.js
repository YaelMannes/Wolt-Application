import React from "react";
import { View, TouchableOpacity, Text } from "react-native";
import AppInput from "./AppInput"; 
import styles from "./SearchBar.styles";

export default function SearchBar({ value, on_change, on_search, placeholder }) {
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