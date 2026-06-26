import React, { useState } from "react";
import { View, Text, Image, ScrollView, Pressable } from "react-native";
import * as ImagePicker from "expo-image-picker";

import AppInput from "../../components/common/AppInput";
import AppButton from "../../components/common/AppButton";
import { register_user } from "../../services/auth_service";
import { is_valid_email, is_valid_password } from "../../utils/validators";
import styles from "./RegisterScreen.styles";

const USER_ROLES = ["regular", "restaurant_owner"];
const PHONE_PREFIXES = ["050", "052", "053", "054", "055", "056", "057", "058", "059"];

export default function RegisterScreen({ navigation }) {
    const [form, set_form] = useState({
        username: "",
        password: "",
        confirm_password: "",
        name: "",
        phone_prefix: "050",
        phone_number: "",
        email: "",
        address: "",
        image: "",
        role: "regular",
        geolocation: {
            lat: "",
            lng: ""
        }
    });

    const [error, set_error] = useState("");

    function update_field(field, value) {
        set_form({ ...form, [field]: value });
    }

    function update_geolocation(field, value) {
        set_form({
            ...form,
            geolocation: {
                ...form.geolocation,
                [field]: value
            }
        });
    }

    async function pick_image() {
        const result = await ImagePicker.launchImageLibraryAsync({
            allowsEditing: true,
            quality: 0.5,
            base64: true
        });

        if (!result.canceled) {
            const asset = result.assets[0];
            update_field(
                "image",
                asset.base64
                    ? `data:image/jpeg;base64,${asset.base64}`
                    : asset.uri
            );
        }
    }

    function validate_form() {
        if (!form.username.trim()) {
            return "Username is required.";
        }

        if (!form.name.trim()) {
            return "Full name is required.";
        }

        if (form.phone_number.length !== 7) {
            return "Please enter a valid 7-digit phone number.";
        }

        if (!form.address.trim()) {
            return "Address is required.";
        }

        if (!form.email.trim()) {
            return "Email is required.";
        }

        if (!is_valid_email(form.email)) {
            return "Email is not valid.";
        }

        if (!form.role) {
            return "Account type is required.";
        }

        if (
            form.geolocation.lat === "" ||
            form.geolocation.lng === "" ||
            Number(form.geolocation.lat) === 0 ||
            Number(form.geolocation.lng) === 0
        ) {
            return "Location is required.";
        }

        if (!form.password.trim()) {
            return "Password is required.";
        }

        if (!is_valid_password(form.password)) {
            return "Password must be at least 8 characters and include letters and numbers.";
        }

        if (!form.confirm_password.trim()) {
            return "Please confirm your password.";
        }

        if (form.password !== form.confirm_password) {
            return "Passwords do not match.";
        }

        if (!form.image) {
            return "Profile image is required.";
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

            const {
                confirm_password,
                phone_prefix,
                phone_number,
                geolocation,
                ...user_data
            } = form;

            await register_user({
                ...user_data,
                phone: `${phone_prefix}${phone_number}`,
                geolocation: {
                    lat: Number(geolocation.lat),
                    lng: Number(geolocation.lng)
                }
            });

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
                <AppInput
                    placeholder="Username"
                    value={form.username}
                    onChangeText={(v) => update_field("username", v)}
                    autoCapitalize="none"
                />

                <AppInput
                    placeholder="Name"
                    value={form.name}
                    onChangeText={(v) => update_field("name", v)}
                />

                <Text style={styles.input_label}>Account Type</Text>

                <View style={styles.selection_container}>
                    {USER_ROLES.map((role) => (
                        <Pressable
                            key={role}
                            style={[
                                styles.selection_button,
                                form.role === role && styles.selection_button_active
                            ]}
                            onPress={() => update_field("role", role)}
                        >
                            <Text
                                style={[
                                    styles.selection_button_text,
                                    form.role === role && styles.selection_button_text_active
                                ]}
                            >
                                {role === "regular" ? "Regular User" : "Restaurant Owner"}
                            </Text>
                        </Pressable>
                    ))}
                </View>

                <Text style={styles.input_label}>Phone Number</Text>

                <Text style={styles.input_label}>Phone Prefix</Text>

                <View style={styles.selection_container}>
                    {PHONE_PREFIXES.map((prefix) => (
                        <Pressable
                            key={prefix}
                            style={[
                                styles.selection_button,
                                form.phone_prefix === prefix && styles.selection_button_active
                            ]}
                            onPress={() => update_field("phone_prefix", prefix)}
                        >
                            <Text
                                style={[
                                    styles.selection_button_text,
                                    form.phone_prefix === prefix && styles.selection_button_text_active
                                ]}
                            >
                                {prefix}
                            </Text>
                        </Pressable>
                    ))}
                </View>

                <Text style={styles.input_label}>Phone Number</Text>

                <AppInput
                    placeholder="XXXXXXX"
                    value={form.phone_number}
                    onChangeText={(value) =>
                        update_field("phone_number", value.replace(/\D/g, "").slice(0, 7))
                    }
                    keyboardType="number-pad"
                    maxLength={7}
                />

                <AppInput
                    placeholder="Address"
                    value={form.address}
                    onChangeText={(v) => update_field("address", v)}
                />

                <AppInput
                    placeholder="Email"
                    value={form.email}
                    onChangeText={(v) => update_field("email", v)}
                    keyboardType="email-address"
                    autoCapitalize="none"
                />

                <AppInput
                    placeholder="Password"
                    value={form.password}
                    onChangeText={(v) => update_field("password", v)}
                    secureTextEntry
                />

                <Text style={styles.helper_text}>
                    At least 8 characters, including letters and numbers.
                </Text>

                <AppInput
                    placeholder="Confirm Password"
                    value={form.confirm_password}
                    onChangeText={(v) => update_field("confirm_password", v)}
                    secureTextEntry
                />

                <View style={styles.location_row}>
                    <View style={styles.location_box}>
                        <AppInput
                            placeholder="Latitude"
                            value={form.geolocation.lat}
                            onChangeText={(v) => update_geolocation("lat", v)}
                            keyboardType="numeric"
                        />
                    </View>

                    <View style={styles.location_box}>
                        <AppInput
                            placeholder="Longitude"
                            value={form.geolocation.lng}
                            onChangeText={(v) => update_geolocation("lng", v)}
                            keyboardType="numeric"
                        />
                    </View>
                </View>

                {error ? <Text style={styles.error}>{error}</Text> : null}

                <AppButton title="Register" onPress={handle_register} />
            </View>
        </ScrollView>
    );
}