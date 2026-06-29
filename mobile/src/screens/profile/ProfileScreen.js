import React from "react";
import { View, Text, Image, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import AppButton from "../../components/common/AppButton";
import { useAuth } from "../../context/AuthContext";
import { useTheme } from "../../context/ThemeContext";
import getDynamicStyles from "./ProfileScreen.styles";

export default function ProfileScreen() {
    const { user, logout } = useAuth();
    const { colors, isDark, toggleTheme } = useTheme();
    
    const styles = getDynamicStyles(colors);

    return (
    <View style={styles.container}>
        <View style={styles.card}>
            {user?.image ? (
                <Image source={{ uri: user.image }} style={styles.image} />
            ) : null}

            <Text style={styles.title}>{user?.name || "Profile"}</Text>

            <Text style={styles.row}>Username: {user?.username}</Text>
            <Text style={styles.row}>Name: {user?.name}</Text>
            <Text style={styles.row}>Phone: {user?.phone || "Not provided"}</Text>
            <Text style={styles.row}>Address: {user?.address || "Not provided"}</Text>
            <Text style={styles.row}>Email: {user?.email || "Not provided"}</Text>
            <Text style={styles.row}>Role: {user?.role || "Not provided"}</Text>

            <TouchableOpacity onPress={toggleTheme} style={{ marginVertical: 20, alignItems: 'center' }}>
                <Ionicons name={isDark ? "sunny" : "moon"} size={30} color={colors.text} />
                <Text style={{ color: colors.text }}>
                    {isDark ? "Switch to Light Mode" : "Switch to Dark Mode"}
                </Text>
            </TouchableOpacity>

            <AppButton title="Logout" onPress={logout} />
        </View>
    </View>
);
}