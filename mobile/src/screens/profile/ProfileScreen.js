import React from "react";
import { View, Text, Image, Alert } from "react-native";
import AppButton from "../../components/common/AppButton";
import { useAuth } from "../../context/AuthContext";
import styles from "./ProfileScreen.styles";
import { useCart } from "../../context/CartContext";

export default function ProfileScreen() {
    const { user, logout } = useAuth();
    const { clearCart } = useCart();

    function handle_logout() {
        Alert.alert(
            "Logout",
            "Are you sure you want to log out?",
            [
                {
                    text: "Cancel",
                    style: "cancel"
                },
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
        <View style={styles.container}>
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

                <View style={styles.logout_box}>
                    <AppButton title="Logout" onPress={handle_logout} />
                </View>
            </View>
        </View>
    );
}