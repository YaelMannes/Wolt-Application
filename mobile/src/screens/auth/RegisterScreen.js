import React, { useState } from "react";
import { View, Text, Image, ScrollView, Pressable, Modal, Alert, Platform, StatusBar, SafeAreaView } from "react-native";
import * as ImagePicker from "expo-image-picker";

import AppInput from "../../components/common/AppInput";
import AppButton from "../../components/common/AppButton";
import { register_user } from "../../services/auth_service";
import { is_valid_email, is_valid_password } from "../../utils/validators";
import { useTheme } from "../../context/ThemeContext";
import styles from "./RegisterScreen.styles";

const USER_ROLES = ["regular", "restaurant_owner"];
const PHONE_PREFIXES = ["050", "052", "053", "054", "055", "056", "057", "058", "059"];

export default function RegisterScreen({ navigation }) {
    const { colors, isDark } = useTheme();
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
    const [is_prefix_modal_open, set_is_prefix_modal_open] = useState(false);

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

    function change_geolocation(field, amount) {
        const current_value = Number(form.geolocation[field]) || 0;

        set_form({
            ...form,
            geolocation: {
                ...form.geolocation,
                [field]: String(current_value + amount)
            }
        });
    }

    function pick_image() {
        if (Platform.OS === "web") {
            pick_image_from_gallery();
            return;
        }

        Alert.alert(
            "Choose profile image",
            "Where do you want to choose the image from?",
            [
                {
                    text: "Gallery",
                    onPress: pick_image_from_gallery
                },
                {
                    text: "Camera",
                    onPress: pick_image_from_camera
                },
                {
                    text: "Cancel",
                    style: "cancel"
                }
            ]
        );
    }

    async function pick_image_from_gallery() {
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

    async function pick_image_from_camera() {
        const permission = await ImagePicker.requestCameraPermissionsAsync();

        if (!permission.granted) {
            set_error("Camera permission is required.");
            return;
        }

        const result = await ImagePicker.launchCameraAsync({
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
        if (!form.username.trim()) return "Username is required.";
        if (!form.name.trim()) return "Full name is required.";
        if (form.phone_number.length !== 7) return "Please enter a valid 7-digit phone number.";
        if (!form.address.trim()) return "Address is required.";
        if (!form.email.trim()) return "Email is required.";
        if (!is_valid_email(form.email)) return "Email is not valid.";
        if (!form.role) return "Account type is required.";

        if (
            form.geolocation.lat === "" ||
            form.geolocation.lng === "" ||
            Number(form.geolocation.lat) === 0 ||
            Number(form.geolocation.lng) === 0
        ) {
            return "Location is required.";
        }

        if (!form.password.trim()) return "Password is required.";
        if (!is_valid_password(form.password)) {
            return "Password must be at least 8 characters and include letters and numbers.";
        }
        if (!form.confirm_password.trim()) return "Please confirm your password.";
        if (form.password !== form.confirm_password) return "Passwords do not match.";
        if (!form.image) return "Profile image is required.";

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
        <SafeAreaView style={{ flex: 1, backgroundColor: colors.background }}>
            <StatusBar barStyle={isDark ? "light-content" : "dark-content"} backgroundColor={colors.background} />
            <ScrollView contentContainerStyle={[styles.container, { backgroundColor: colors.background }]}>
                <Text style={[styles.title, { color: colors.text }]}>Create your account</Text>
                <Text style={[styles.subtitle, { color: colors.text_muted }]}>Join Wolt and start ordering in a few taps.</Text>

                <View style={styles.image_box}>
                    {form.image ? (
                        <Image source={{ uri: form.image }} style={styles.image} />
                    ) : (
                        <View style={[styles.empty_image, { backgroundColor: colors.surface, borderColor: colors.border }]}>
                            <Text style={[styles.empty_image_text, { color: colors.text_muted }]}>+</Text>
                        </View>
                    )}

                    <AppButton
                        title="Choose Profile Image"
                        variant="secondary"
                        onPress={pick_image}
                    />
                </View>

                <View style={[styles.form_card, { backgroundColor: colors.surface, borderColor: colors.border }]}>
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

                    <Text style={[styles.input_label, { color: colors.text }]}>Account Type</Text>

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

                    <Text style={[styles.input_label, { color: colors.text }]}>Phone Number</Text>

                    <View style={styles.phone_row}>
                        <Pressable
                            style={[styles.prefix_button, { backgroundColor: colors.surface, borderColor: colors.border }]}
                            onPress={() => set_is_prefix_modal_open(true)}
                        >
                            <Text style={[styles.prefix_button_text, { color: colors.text }]}>{form.phone_prefix} ▼</Text>
                        </Pressable>

                        <View style={styles.phone_input_box}>
                            <AppInput
                                placeholder="XXXXXXX"
                                value={form.phone_number}
                                onChangeText={(value) =>
                                    update_field("phone_number", value.replace(/\D/g, "").slice(0, 7))
                                }
                                keyboardType="number-pad"
                                maxLength={7}
                            />
                        </View>
                    </View>

                    <Modal visible={is_prefix_modal_open} transparent animationType="slide">
                        <Pressable
                            style={styles.modal_overlay}
                            onPress={() => set_is_prefix_modal_open(false)}
                        >
                            <View style={[styles.prefix_modal, { backgroundColor: colors.surface }]}>
                                <ScrollView>
                                    {PHONE_PREFIXES.map((prefix) => (
                                        <Pressable
                                            key={prefix}
                                            style={[styles.prefix_option, { borderBottomColor: colors.border }]}
                                            onPress={() => {
                                                update_field("phone_prefix", prefix);
                                                set_is_prefix_modal_open(false);
                                            }}
                                        >
                                            <Text style={[styles.prefix_option_text, { color: colors.text }]}>{prefix}</Text>
                                        </Pressable>
                                    ))}
                                </ScrollView>
                            </View>
                        </Pressable>
                    </Modal>

                    <AppInput
                        placeholder="Address"
                        value={form.address}
                        onChangeText={(v) => update_field("address", v)}
                    />

                    <AppInput
                        placeholder="name@example.com"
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

                    <Text style={[styles.helper_text, { color: colors.text_muted }]}>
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

                            <View style={styles.inline_arrows}>
                                <Pressable onPress={() => change_geolocation("lat", 1)}>
                                    <Text style={[styles.inline_arrow_text, { color: colors.text }]}>▲</Text>
                                </Pressable>
                                <Pressable onPress={() => change_geolocation("lat", -1)}>
                                    <Text style={[styles.inline_arrow_text, { color: colors.text }]}>▼</Text>
                                </Pressable>
                            </View>
                        </View>

                        <View style={styles.location_box}>
                            <AppInput
                                placeholder="Longitude"
                                value={form.geolocation.lng}
                                onChangeText={(v) => update_geolocation("lng", v)}
                                keyboardType="numeric"
                            />

                            <View style={styles.inline_arrows}>
                                <Pressable onPress={() => change_geolocation("lng", 1)}>
                                    <Text style={[styles.inline_arrow_text, { color: colors.text }]}>▲</Text>
                                </Pressable>
                                <Pressable onPress={() => change_geolocation("lng", -1)}>
                                    <Text style={[styles.inline_arrow_text, { color: colors.text }]}>▼</Text>
                                </Pressable>
                            </View>
                        </View>
                    </View>

                    {error ? <Text style={[styles.error, { color: colors.danger }]}>{error}</Text> : null}

                    <AppButton title="Register" onPress={handle_register} />
                </View>
            </ScrollView>
        </SafeAreaView>
    );
}