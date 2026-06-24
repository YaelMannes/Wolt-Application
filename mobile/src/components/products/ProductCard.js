import React from "react";
import { View, Text, Image, TouchableOpacity } from "react-native";
import styles from "./ProductCard.styles";

export default function ProductCard({ item, on_add_to_cart, isLoggedIn, isRestaurantOpen }) {
    
    return (
        <View style={[styles.card, !item.isAvailable && styles.unavailable]}>
            {/* Status Badge */}
            <View style={[styles.badge, item.isAvailable ? styles.open : styles.closed]}>
                <Text style={styles.badgeText}>
                    {item.isAvailable ? "AVAILABLE" : "OUT OF STOCK"}
                </Text>
            </View>

            {/* Image */}
            {item.imageUrl && (
                <Image source={{ uri: item.imageUrl }} style={styles.image} />
            )}
            
            <View style={styles.content}>
                <Text style={styles.title}>{item.name}</Text>
                
                {item.category && <Text style={styles.category}>{item.category}</Text>}

                {/* Dietary Tags */}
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
                    <Text style={styles.price}>₪{item.price}</Text>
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
