import React from "react";
import { View, Text, Image } from "react-native";
import AppButton from "../../components/common/AppButton";
import { useAuth } from "../../context/AuthContext";
import styles from "./ProfileScreen.styles";

export default function ProfileScreen() {
    const { user, logout } = useAuth();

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

                <AppButton title="Logout" onPress={logout} />
            </View>
        </View>
    );
}