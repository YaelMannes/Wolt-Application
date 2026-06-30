import React, { useState, useEffect } from "react";
import { View, Text, Image, TouchableOpacity, Alert, Pressable, Platform } from "react-native";
import { useAuth } from "../../context/AuthContext";
import { toggle_favorite_product } from "../../services/products_service";
import { getDynamicStyles } from "./ProductCard.styles";
import { useTheme } from "../../context/ThemeContext";
import { useCart } from "../../context/CartContext";

export default function ProductCard({ item, on_add_to_cart, isLoggedIn, isRestaurantOpen, onEdit, onDelete, restaurantOwnerId }) {
    const { user, updateUser } = useAuth();
    const { colors, isDark } = useTheme();
    const styles = getDynamicStyles(colors, isDark);
    const productId = item.id || item._id;
    const isOwner = user?.role === "restaurant_owner" && user?.id === restaurantOwnerId;

    const { addToCart, checkCartConflict, clearCart } = useCart();
    const [isFavorite, setIsFavorite] = useState(user?.favoriteProducts?.includes(productId) || false);

    useEffect(() => {
        setIsFavorite(user?.favoriteProducts?.includes(productId) || false);
    }, [user?.favoriteProducts, productId]);

    const toggleFavorite = async () => {
        if (!user) {
            Alert.alert("Error", "Please login to save products!");
            return;
        }

        const newStatus = !isFavorite;
        setIsFavorite(newStatus);

        const newFavorites = newStatus 
            ? [...(user.favoriteProducts || []), productId]
            : user.favoriteProducts.filter(id => id !== productId);
        
        try {
            const updatedUser = await toggle_favorite_product(user.id, newFavorites);
            updateUser(updatedUser);
        } catch (err) {
            setIsFavorite(!newStatus);
            Alert.alert("Error", "Failed to update favorites.");
        }
    };

    const handleDelete = () => {
        if (Platform.OS === "web") {
            if (window.confirm("Are you sure you want to delete this product?")) {
                onDelete(item.id || item._id);
            }
        } else {
            Alert.alert("Delete", "Are you sure you want to delete this product?", [
                { text: "Cancel", style: "cancel" },
                { 
                    text: "Delete", 
                    style: "destructive", 
                    onPress: async () => {
                        await onDelete(item.id || item._id);
                    } 
                }
            ]);
        }
    };

    const handleAddToCart = async () => {
        // Ensure the item object passed to the context has a clear restaurant_id
        const itemWithRestId = {
            ...item,
            restaurant_id: item.restaurant_id || item.restaurantId
        };

        if (checkCartConflict(itemWithRestId)) {

            // Check if the application is running in a web browser
            if (Platform.OS === 'web') {

                // Browser-native confirmation dialog for Web
                const userConfirmed = window.confirm(
                    "You have items from a different restaurant in your cart. Do you want to clear the current cart and add this item?"
                );
                
                if (userConfirmed) {
                    await clearCart();
                    await addToCart(itemWithRestId);
                }
            } else {

                // Mobile-native for Android
                Alert.alert(
                    "Replace Cart",
                    "You have items from a different restaurant in your cart. Do you want to clear the current cart and add this item?",
                    [
                        { text: "Cancel", style: "cancel" },
                        { 
                            text: "Replace", 
                            onPress: async () => {
                                await clearCart();
                                await addToCart(itemWithRestId);
                            } 
                        }
                    ]
                );
            }
        } else {
            // No conflict, proceed to add the item
            await addToCart(itemWithRestId);
        }
    };;

    return (
        <View style={[styles.card, { backgroundColor: colors.surface }, !item.isAvailable && styles.grayscaleCard]}>        
            <View style={[styles.badge, item.isAvailable ? styles.open : styles.closed]}>
                <Text style={styles.badgeText}>
                    {item.isAvailable ? "AVAILABLE" : "OUT OF STOCK"}
                </Text>
            </View>

            <View style={styles.actions} pointerEvents="auto">
                <TouchableOpacity activeOpacity={0.6} style={[styles.actionButton, { backgroundColor: colors.background + 'cc' }]} onPress={toggleFavorite}>
                    <Text style={styles.actionText}>{isFavorite ? "❤️" : "🤍"}</Text>
                </TouchableOpacity>
                
                {isOwner && (
                    <>
                        <TouchableOpacity activeOpacity={0.6} style={[styles.actionButton, { backgroundColor: colors.background + 'cc' }]} onPress={handleDelete}>
                            <Text style={styles.actionText}>🗑️</Text>
                        </TouchableOpacity>
                        <TouchableOpacity activeOpacity={0.6} style={[styles.actionButton, { backgroundColor: colors.background + 'cc' }]} onPress={() => onEdit(item)}>
                            <Text style={styles.actionText}>⚙️</Text>
                        </TouchableOpacity>
                    </>
                )}
            </View>

            {item.imageUrl ? (
                <Image 
                    source={{ 
                        uri: item.imageUrl.startsWith('blob:') 
                            ? item.imageUrl.replace('blob:', 'file://')
                            : item.imageUrl 
                    }} 
                    style={[styles.image, !item.isAvailable && styles.grayscaleImage]}
                    onError={(e) => console.log("Image load error:", e.nativeEvent.error)}
                />
            ) : (
                <View style={[styles.imagePlaceholder, !item.isAvailable && styles.grayscaleImage]}>
                    <Text style={styles.imageText}>{item.name?.charAt(0) || "P"}</Text>
                </View>
            )}

            <View style={[styles.content, !item.isAvailable && styles.grayscaleContent]}>
                <Text style={[styles.title, { color: colors.text }]}>{item.name}</Text>
                
                {item.category && (
                    <View style={styles.categoryBadge}>
                        <Text style={[styles.categoryText, { color: colors.primary }]}>{item.category}</Text>
                    </View>
                )}
                
                {item.dietaryInfo?.length > 0 && (
                    <View style={styles.dietaryContainer}>
                        {item.dietaryInfo.map((info, i) => (
                            <View key={i} style={styles.dietaryTag}>
                                <Text style={styles.dietaryText}>{info}</Text>
                            </View>
                        ))}
                    </View>
                )}

                <Text style={[styles.description, { color: colors.text_muted }]} numberOfLines={2}>{item.description}</Text>

                <View style={styles.footer}>
                    <Text style={[styles.price, { color: colors.text }]}>{"₪" + item.price}</Text> 
                    
                    {item.isAvailable && isLoggedIn && isRestaurantOpen && (
                        <TouchableOpacity style={styles.addButton} onPress={handleAddToCart}>
                            <Text style={styles.addButtonText}>Add</Text>
                        </TouchableOpacity>
                    )}
                </View>
            </View>
        </View>
    );
}