import React from "react";
import { View, Text, StyleSheet } from "react-native";
import AppButton from "../../components/common/AppButton";
import { useAuth } from "../../context/AuthContext";

export default function ProfileScreen() {
    const { user, logout } = useAuth();

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Profile</Text>
            <Text>Username: {user?.username}</Text>
            <Text>Name: {user?.name}</Text>
            <Text>Role: {user?.role}</Text>
            <AppButton title="Logout" onPress={logout} />
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, padding: 20, backgroundColor: "#f7f7f7" },
    title: { fontSize: 24, fontWeight: "700", marginBottom: 16 }
});
