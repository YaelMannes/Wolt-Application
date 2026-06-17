import React, { useState } from "react";
import { View, Text, StyleSheet } from "react-native";
import AppInput from "../../components/common/AppInput";
import AppButton from "../../components/common/AppButton";
import { login_user } from "../../services/auth_service";
import { useAuth } from "../../context/AuthContext";

export default function LoginScreen({ navigation }) {
    const [username, set_username] = useState("");
    const [password, set_password] = useState("");
    const [error, set_error] = useState("");
    const { login } = useAuth();

    async function handle_login() {
        try {
            set_error("");

            if (!username || !password) {
                set_error("Username and password are required");
                return;
            }

            const data = await login_user(username, password);
            login(data);
        } catch (err) {
            set_error(err.message);
        }
    }

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Login</Text>
            <AppInput placeholder="Username" value={username} onChangeText={set_username} />
            <AppInput placeholder="Password" value={password} onChangeText={set_password} secureTextEntry />
            {error ? <Text style={styles.error}>{error}</Text> : null}
            <AppButton title="Login" onPress={handle_login} />
            <AppButton title="Create Account" onPress={() => navigation.navigate("Register")} />
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, padding: 20, justifyContent: "center", backgroundColor: "#f7f7f7" },
    title: { fontSize: 28, fontWeight: "700", marginBottom: 16 },
    error: { color: "red", marginVertical: 8 }
});
