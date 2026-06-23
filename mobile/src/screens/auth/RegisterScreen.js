import React, { useState } from "react";
import { View, Text, Image, ScrollView } from "react-native";
import * as ImagePicker from "expo-image-picker";
import AppInput from "../../components/common/AppInput";
import AppButton from "../../components/common/AppButton";
import { register_user } from "../../services/auth_service";
import { is_valid_email, is_valid_password } from "../../utils/validators";
import styles from "./RegisterScreen.styles";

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

    function validate_form() {
        if (!form.username || !form.password || !form.confirm_password || !form.name || !form.phone || !form.email || !form.address || !form.image) {
            return "All fields are required";
        }

        if (!is_valid_password(form.password)) {
            return "Password must be at least 8 characters and include letters and numbers";
        }

        if (form.password !== form.confirm_password) {
            return "Passwords do not match";
        }

        if (!is_valid_email(form.email)) {
            return "Please enter a valid email address";
        }

        return "";
    }

    async function handle_register() {
        try {
            set_error("");
            const validation_error = validate_form();

            if (validation_error) {
                set_error(validation_error);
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
            <Text style={styles.title}>Create your account</Text>
            <Text style={styles.subtitle}>Join Wolt and start ordering in a few taps.</Text>

            <View style={styles.image_box}>
                {form.image ? (
                    <Image source={{ uri: form.image }} style={styles.image} />
                ) : (
                    <View style={styles.empty_image}>
                        <Text style={styles.empty_image_text}>+</Text>
                    </View>
                )}
                <AppButton title="Choose Profile Image" variant="secondary" onPress={pick_image} />
            </View>

            <View style={styles.form_card}>
                <AppInput placeholder="Username" value={form.username} onChangeText={(v) => update_field("username", v)} />
                <AppInput placeholder="Password" value={form.password} onChangeText={(v) => update_field("password", v)} secureTextEntry />
                <Text style={styles.helper_text}>At least 8 characters, including letters and numbers.</Text>
                <AppInput placeholder="Confirm Password" value={form.confirm_password} onChangeText={(v) => update_field("confirm_password", v)} secureTextEntry />
                <AppInput placeholder="Name" value={form.name} onChangeText={(v) => update_field("name", v)} />
                <AppInput placeholder="Phone" value={form.phone} onChangeText={(v) => update_field("phone", v)} keyboardType="phone-pad" />
                <AppInput placeholder="Email" value={form.email} onChangeText={(v) => update_field("email", v)} keyboardType="email-address" autoCapitalize="none" />
                <AppInput placeholder="Address" value={form.address} onChangeText={(v) => update_field("address", v)} />
                {error ? <Text style={styles.error}>{error}</Text> : null}
                <AppButton title="Register" onPress={handle_register} />
            </View>
        </ScrollView>
    );
}
