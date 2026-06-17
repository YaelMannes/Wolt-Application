import React, { useState } from "react";
import { View, Text, StyleSheet, Image, ScrollView } from "react-native";
import * as ImagePicker from "expo-image-picker";
import AppInput from "../../components/common/AppInput";
import AppButton from "../../components/common/AppButton";
import { register_user } from "../../services/auth_service";

export default function RegisterScreen({ navigation }) {
    const [form, set_form] = useState({
        username: "",
        password: "",
        confirm_password: "",
        name: "",
        phone: "",
        email: "",
        address: "",
        image: "",
        role: "regular"
    });
    const [error, set_error] = useState("");

    function update_field(field, value) {
        set_form({ ...form, [field]: value });
    }

    async function pick_image() {
        const result = await ImagePicker.launchImageLibraryAsync({
            allowsEditing: true,
            quality: 0.5,
            base64: true
        });

        if (!result.canceled) {
            const asset = result.assets[0];
            update_field("image", asset.base64 ? `data:image/jpeg;base64,${asset.base64}` : asset.uri);
        }
    }

    async function handle_register() {
        try {
            set_error("");

            if (form.password !== form.confirm_password) {
                set_error("Passwords do not match");
                return;
            }

            const { confirm_password, ...user_data } = form;
            await register_user(user_data);
            navigation.navigate("Login");
        } catch (err) {
            set_error(err.message);
        }
    }

    return (
        <ScrollView contentContainerStyle={styles.container}>
            <Text style={styles.title}>Register</Text>
            {form.image ? <Image source={{ uri: form.image }} style={styles.image} /> : null}
            <AppButton title="Choose Profile Image" onPress={pick_image} />
            <AppInput placeholder="Username" value={form.username} onChangeText={(v) => update_field("username", v)} />
            <AppInput placeholder="Password" value={form.password} onChangeText={(v) => update_field("password", v)} secureTextEntry />
            <AppInput placeholder="Confirm Password" value={form.confirm_password} onChangeText={(v) => update_field("confirm_password", v)} secureTextEntry />
            <AppInput placeholder="Name" value={form.name} onChangeText={(v) => update_field("name", v)} />
            <AppInput placeholder="Phone" value={form.phone} onChangeText={(v) => update_field("phone", v)} />
            <AppInput placeholder="Email" value={form.email} onChangeText={(v) => update_field("email", v)} />
            <AppInput placeholder="Address" value={form.address} onChangeText={(v) => update_field("address", v)} />
            {error ? <Text style={styles.error}>{error}</Text> : null}
            <AppButton title="Register" onPress={handle_register} />
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: { padding: 20, backgroundColor: "#f7f7f7" },
    title: { fontSize: 28, fontWeight: "700", marginBottom: 16 },
    image: { width: 100, height: 100, borderRadius: 50, alignSelf: "center", marginBottom: 12 },
    error: { color: "red", marginVertical: 8 }
});
