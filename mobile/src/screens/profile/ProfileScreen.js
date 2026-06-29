import React from "react";
import { View, Text, Image, TouchableOpacity, Alert, ScrollView } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import AppButton from "../../components/common/AppButton";
import { useAuth } from "../../context/AuthContext";
import { useTheme } from "../../context/ThemeContext";
import { useCart } from "../../context/CartContext";
import getDynamicStyles from "./ProfileScreen.styles";

export default function ProfileScreen() {
    const { user, logout } = useAuth();
    const { clearCart } = useCart();
    const { colors, isDark, toggleTheme } = useTheme();
    
    const styles = getDynamicStyles(colors);

function handle_logout() {
    if (typeof window !== "undefined" && window.confirm) {
        const confirmed = window.confirm("Are you sure you want to log out?");

        if (confirmed) {
            clearCart();
            logout();
        }

        return;
    }

    Alert.alert(
        "Logout",
        "Are you sure you want to log out?",
        [
            { text: "Cancel", style: "cancel" },
            {
                text: "Logout",
                style: "destructive",
                onPress: () => {
                    clearCart();
                    logout();
                }
            }
        ]
    );
}

    return (
        <ScrollView
            style={styles.container}
            contentContainerStyle={styles.content_container}
            keyboardShouldPersistTaps="handled"
        >
            <View style={styles.card}>
                {user?.image ? (
                    <Image source={{ uri: user.image }} style={styles.image} />
                ) : null}

                <Text style={styles.title}>{user?.name || "Profile"}</Text>
                <Text style={styles.section_title}>Personal Information</Text>

                <View style={styles.info_row}>
                    <Text style={styles.label}>👤 Username</Text>
                    <Text style={styles.value}>{user?.username || "Not provided"}</Text>
                </View>

                <View style={styles.info_row}>
                    <Text style={styles.label}>📝 Name</Text>
                    <Text style={styles.value}>{user?.name || "Not provided"}</Text>
                </View>

                <View style={styles.info_row}>
                    <Text style={styles.label}>📞 Phone</Text>
                    <Text style={styles.value}>{user?.phone || "Not provided"}</Text>
                </View>

                <View style={styles.info_row}>
                    <Text style={styles.label}>📍 Address</Text>
                    <Text style={styles.value}>{user?.address || "Not provided"}</Text>
                </View>

                <View style={styles.info_row}>
                    <Text style={styles.label}>✉️ Email</Text>
                    <Text style={styles.value}>{user?.email || "Not provided"}</Text>
                </View>

                <View style={styles.info_row}>
                    <Text style={styles.label}>🛡️ Role</Text>
                    <Text style={styles.value}>{user?.role || "Not provided"}</Text>
                </View>

                <TouchableOpacity onPress={toggleTheme} style={{ marginVertical: 20, alignItems: "center" }}>
                    <Ionicons name={isDark ? "sunny" : "moon"} size={30} color={colors.text} />
                    <Text style={{ color: colors.text }}>
                        {isDark ? "Switch to Light Mode" : "Switch to Dark Mode"}
                    </Text>
                </TouchableOpacity>

                <View style={styles.logout_box}>
                    <AppButton title="Logout" onPress={handle_logout} />
                </View>
            </View>
        </ScrollView>
    );
}