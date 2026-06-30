import React, { useState } from "react";
import { View, Text, StatusBar } from "react-native";
import AsyncStorage from '@react-native-async-storage/async-storage';
import AppInput from "../../components/common/AppInput";
import AppButton from "../../components/common/AppButton";
import { login_user } from "../../services/auth_service";
import { useAuth } from "../../context/AuthContext";
import { useTheme } from "../../context/ThemeContext";
import styles from "./LoginScreen.styles";

export default function LoginScreen({ navigation }) {
    const [username, set_username] = useState("");
    const [password, set_password] = useState("");
    const [error, set_error] = useState("");
    const { login } = useAuth();
    const { colors, isDark } = useTheme();

    async function handle_login() {
        try {
            set_error("");

            if (!username || !password) {
                set_error("Username and password are required");
                return;
            }

            const data = await login_user(username, password);

            if (data.token) {
                await AsyncStorage.setItem('token', data.token);
            }

            login(data);
        } catch (err) {
            set_error(err.message);
        }
    }

    return (
        <View style={[styles.container, { backgroundColor: colors.background }]}>
            <StatusBar barStyle={isDark ? "light-content" : "dark-content"} backgroundColor={colors.background} />
            <View style={styles.hero}>
                <Text style={styles.logo}>Wolt</Text>
                <Text style={[styles.title, { color: colors.text }]}>Welcome back</Text>
                <Text style={[styles.subtitle, { color: colors.text_muted }]}>Log in to continue ordering your favorite food.</Text>
            </View>

            <View style={[styles.card, { backgroundColor: colors.surface, borderColor: colors.border }]}>
                <AppInput placeholder="Username" value={username} onChangeText={set_username} />
                <AppInput placeholder="Password" value={password} onChangeText={set_password} secureTextEntry />
                {error ? <Text style={[styles.error, { color: colors.danger }]}>{error}</Text> : null}
                <AppButton title="Login" onPress={handle_login} />
                <AppButton title="Create Account" variant="secondary" onPress={() => navigation.navigate("Register")} />
            </View>
        </View>
    );
}
