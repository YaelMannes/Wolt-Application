import React from "react";
import { View, Text, Image, TouchableOpacity, Alert } from "react-native";
import { useAuth } from "../../context/AuthContext";
import styles from "./ProductCard.styles";

export default function ProductCard({ item, on_add_to_cart, isLoggedIn, isRestaurantOpen, onEdit, onDelete, restaurantOwnerId }) {
    const { user } = useAuth();
    const isOwner = user?.role === "restaurant_owner" && user?.id === restaurantOwnerId;

    const handleDelete = () => {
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
    };

    return (
        <View style={[styles.card, !item.isAvailable && styles.grayscaleCard]}>           
            <View style={[styles.badge, item.isAvailable ? styles.open : styles.closed]}>
                <Text style={styles.badgeText}>
                    {item.isAvailable ? "AVAILABLE" : "OUT OF STOCK"}
                </Text>
            </View>
            {isOwner && (
                <View style={styles.actions}>
                    <TouchableOpacity style={styles.actionButton} onPress={handleDelete}>
                        <Text style={styles.actionText}>🗑️</Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.actionButton} onPress={() => onEdit(item)}>
                        <Text style={styles.actionText}>⚙️</Text>
                    </TouchableOpacity>
                </View>
            )}
            {item.imageUrl && (
                <Image 
                    source={{ uri: item.imageUrl }} 
                    style={[styles.image, !item.isAvailable && styles.grayscaleImage]}
                    onError={(e) => console.log("Image load error:", e.nativeEvent.error)}
                />
            )}
            <View style={[styles.content, !item.isAvailable && styles.grayscaleContent]}>
                <Text style={styles.title}>{item.name}</Text>
                
                {item.category && (
                    <View style={styles.categoryBadge}>
                        <Text style={styles.categoryText}>{item.category}</Text>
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

                <Text style={styles.description} numberOfLines={2}>{item.description}</Text>

                <View style={styles.footer}>
                    <Text style={styles.price}>{"₪" + item.price}</Text> 
                    
                    {item.isAvailable && isLoggedIn && isRestaurantOpen && (
                        <TouchableOpacity style={styles.addButton} onPress={() => on_add_to_cart(item)}>
                            <Text style={styles.addButtonText}>Add</Text>
                        </TouchableOpacity>
                    )}
                </View>
            </View>
        </View>
    );
}