import React, { useState } from "react";
import { View, Text, ScrollView, TouchableOpacity, Image, TextInput, Switch, StatusBar } from "react-native";
import { useNavigation, useRoute } from "@react-navigation/native";
import { useTheme } from "../../context/ThemeContext";
import { create_product } from "../../services/products_service";
import { getDynamicStyles } from "./AddProductScreen.styles";
import * as ImagePicker from 'expo-image-picker';

const CATEGORIES = ["Appetizers", "Breakfast", "Main Course", "Soups", "Dessert", "Salads", "Drinks", "Alcoholic Beverages", "Sushi", "Combo"];
const DIETARY_OPTIONS = ["Vegan", "Gluten-Free", "Spicy", "Vegetarian", "Nut-Free", "Lactose-Free", "Special"];

export default function AddProductScreen() {
    const route = useRoute();
    const { restaurantId } = route.params;
    const navigation = useNavigation();
    const { colors, isDark } = useTheme();
    const styles = getDynamicStyles(colors, isDark);

    const [name, setName] = useState("");
    const [description, setDescription] = useState("");
    const [price, setPrice] = useState("");
    const [calories, setCalories] = useState("");
    const [ingredients, setIngredients] = useState("");
    const [category, setCategory] = useState("");
    const [preparationTime, setPreparationTime] = useState("");
    const [isAvailable, setIsAvailable] = useState(true);
    const [dietaryInfo, setDietaryInfo] = useState([]);
    const [image, setImage] = useState(null);
    const [error, setError] = useState("");

    const toggleDietary = (opt) => {
        setDietaryInfo(prev => prev.includes(opt) ? prev.filter(i => i !== opt) : [...prev, opt]);
    };

    const pickImage = async () => {
        let result = await ImagePicker.launchImageLibraryAsync({ 
            mediaTypes: ImagePicker.MediaTypeOptions.Images, 
            allowsEditing: true, 
            aspect: [4, 3], 
            quality: 0.5,
            base64: true
        });
        if (!result.canceled) setImage(`data:image/jpeg;base64,${result.assets[0].base64}`);
    };

    async function handleSubmit() {
        setError("");

        if (!name.trim()) {
            setError("Product name is required.");
            return;
        }
        if (!description.trim()) {
            setError("Description is required.");
            return;
        }
        if (!price || parseFloat(price) <= 0) {
            setError("Please enter a valid price.");
            return;
        }
        if (!category) {
            setError("Please select a category.");
            return;
        }
        if (dietaryInfo.length === 0) {
            setError("Please select at least one dietary option.");
            return;
        }
        if (!image) {
            setError("Product image is required.");
            return;
        }

        try {
            await create_product(restaurantId, { 
                name, 
                description, 
                price: parseFloat(price), 
                calories: parseInt(calories) || 0, 
                ingredients: ingredients.split(",").map(i => i.trim()), 
                category, 
                preparationTime: parseInt(preparationTime) || 0, 
                isAvailable, 
                dietaryInfo, 
                imageUrl: image 
            });
            navigation.goBack();
        } catch (e) { 
            setError(e.message || "Failed to create product."); 
        }
    }

    return (
        <ScrollView contentContainerStyle={[styles.container, { backgroundColor: colors.background }]}>
            <StatusBar barStyle={isDark ? "light-content" : "dark-content"} backgroundColor={colors.background} />
            <Text style={[styles.title, { color: colors.text }]}>Add New Product</Text>
            
            <View style={[styles.form_card, { backgroundColor: colors.surface, borderColor: colors.border }]}>
                <TouchableOpacity style={styles.image_box} onPress={pickImage}>
                    {image ? <Image source={{ uri: image }} style={styles.image} /> : <View style={[styles.empty_image, { backgroundColor: colors.surface, borderColor: colors.border }]}><Text style={[styles.empty_image_text, { color: colors.text_muted }]}>+</Text></View>}
                </TouchableOpacity>

                <Text style={[styles.input_label, { color: colors.text }]}>Product Name</Text>
                <TextInput style={{...styles.selection_button, textAlign: 'left', width: '100%', backgroundColor: colors.surface, color: colors.text, borderColor: colors.border}} value={name} onChangeText={setName} />

                <Text style={[styles.input_label, { color: colors.text }]}>Description ({description.length}/35)</Text>
                <TextInput style={{...styles.selection_button, textAlign: 'left', width: '100%', backgroundColor: colors.surface, color: colors.text, borderColor: colors.border}} value={description} onChangeText={setDescription} maxLength={35} />

                <View style={styles.row}>
                    <View style={styles.col}>
                        <Text style={[styles.input_label, { color: colors.text }]}>Price (₪)</Text>
                        <TextInput style={[styles.selection_button, {backgroundColor: colors.surface, color: colors.text, borderColor: colors.border}]} keyboardType="numeric" value={price} onChangeText={setPrice} />
                    </View>
                    <View style={styles.col}>
                        <Text style={[styles.input_label, { color: colors.text }]}>Calories</Text>
                        <TextInput style={[styles.selection_button, {backgroundColor: colors.surface, color: colors.text, borderColor: colors.border}]} keyboardType="numeric" value={calories} onChangeText={setCalories} />
                    </View>
                </View>

                <Text style={[styles.input_label, { color: colors.text }]}>Category</Text>
                <View style={styles.selection_container}>
                    {CATEGORIES.map(c => (
                        <TouchableOpacity key={c} style={[styles.selection_button, category === c && styles.selection_button_active]} onPress={() => setCategory(c)}>
                            <Text style={category === c ? styles.selection_button_text_active : styles.selection_button_text}>{c}</Text>
                        </TouchableOpacity>
                    ))}
                </View>

                <Text style={[styles.input_label, { color: colors.text }]}>Dietary Info</Text>
                <View style={styles.selection_container}>
                    {DIETARY_OPTIONS.map(o => (
                        <TouchableOpacity 
                            key={o} 
                            style={[
                                styles.selection_button, 
                                dietaryInfo.includes(o) && styles.dietary_button_active
                            ]} 
                            onPress={() => toggleDietary(o)}
                        >
                            <Text style={dietaryInfo.includes(o) ? styles.dietary_button_text_active : styles.selection_button_text}>
                                {o}
                            </Text>
                        </TouchableOpacity>
                    ))}
                </View>

                <View style={styles.switch_row}>
                    <Text style={[styles.input_label, { color: colors.text }]}>Is Available</Text>
                    <Switch value={isAvailable} onValueChange={setIsAvailable} />
                </View>

                {error ? <Text style={[styles.error, { color: colors.danger }]}>{error}</Text> : null}
                
                <TouchableOpacity style={[styles.selection_button, { backgroundColor: '#00c2e8', borderColor: '#00c2e8', marginTop: 10 }]} onPress={handleSubmit}>
                    <Text style={{ color: 'white', fontWeight: 'bold' }}>Save Product</Text>
                </TouchableOpacity>
            </View>
        </ScrollView>
    );
}