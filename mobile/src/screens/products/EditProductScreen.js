import React, { useState } from "react";
import { View, Text, ScrollView, TouchableOpacity, Image, TextInput, Switch, Alert, StatusBar } from "react-native";
import { useNavigation, useRoute } from "@react-navigation/native";
import { useTheme } from "../../context/ThemeContext";
import { update_product } from "../../services/products_service";
import { getDynamicStyles } from "./AddProductScreen.styles";
import * as ImagePicker from 'expo-image-picker';

const CATEGORIES = ["Appetizers", "Breakfast", "Main Course", "Soups", "Dessert", "Salads", "Drinks", "Alcoholic Beverages", "Sushi", "Combo"];
const DIETARY_OPTIONS = ["Vegan", "Gluten-Free", "Spicy", "Vegetarian", "Nut-Free", "Lactose-Free", "Special"];

export default function EditProductScreen() {
    const route = useRoute();
    
    // Getting the product object passed from the previous screen
    const { product } = route.params;
    const navigation = useNavigation();
    const { colors, isDark } = useTheme();
    const styles = getDynamicStyles(colors, isDark);

    // Initialize state with existing product values
    const [name, setName] = useState(product.name || "");
    const [description, setDescription] = useState(product.description || "");
    const [price, setPrice] = useState(product.price ? product.price.toString() : "");
    const [calories, setCalories] = useState(product.calories ? product.calories.toString() : "");
    const [ingredients, setIngredients] = useState(product.ingredients ? product.ingredients.join(", ") : "");
    const [category, setCategory] = useState(product.category || "");
    const [preparationTime, setPreparationTime] = useState(product.preparationTime ? product.preparationTime.toString() : "");
    const [isAvailable, setIsAvailable] = useState(product.isAvailable ?? true);
    const [dietaryInfo, setDietaryInfo] = useState(product.dietaryInfo || []);
    const [image, setImage] = useState(product.imageUrl || null);
    const [error, setError] = useState("");

    // Toggle selection for dietary options
    const toggleDietary = (opt) => {
        setDietaryInfo(prev => prev.includes(opt) ? prev.filter(i => i !== opt) : [...prev, opt]);
    };

    // Pick image from device library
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

    // Handle form submission and validation
    async function handleUpdate() {
        setError("");

        // Validation checks identical to AddProductScreen
        if (!name.trim()) { setError("Product name is required."); return; }
        if (!description.trim()) { setError("Description is required."); return; }
        if (!price || parseFloat(price) <= 0) { setError("Please enter a valid price."); return; }
        if (!category) { setError("Please select a category."); return; }
        if (dietaryInfo.length === 0) { setError("Please select at least one dietary option."); return; }
        if (!image) { setError("Product image is required."); return; }

        try {

            // Call the service to update the product
            await update_product(product.restaurantId, product.id || product._id, { 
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
            Alert.alert("Success", "Product updated successfully");
            navigation.goBack();
        } catch (e) { 
            setError(e.message || "Failed to update product."); 
        }
    }

    return (
        <ScrollView contentContainerStyle={[styles.container, { backgroundColor: colors.background }]}>
            <StatusBar barStyle={isDark ? "light-content" : "dark-content"} backgroundColor={colors.background} />
            <Text style={[styles.title, { color: colors.text }]}>Edit Product</Text>
            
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
                            style={[styles.selection_button, dietaryInfo.includes(o) && styles.dietary_button_active]} 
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
                
                <TouchableOpacity style={[styles.selection_button, { backgroundColor: '#00c2e8', borderColor: '#00c2e8', marginTop: 10 }]} onPress={handleUpdate}>
                    <Text style={{ color: 'white', fontWeight: 'bold' }}>Update Product</Text>
                </TouchableOpacity>
            </View>
        </ScrollView>
    );
}
