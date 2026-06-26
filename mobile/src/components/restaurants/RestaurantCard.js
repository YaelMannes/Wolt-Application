import React, { useState, useEffect } from "react";
import { View, Text, TouchableOpacity, Image, Alert } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { delete_restaurant } from "../../services/restaurants_service";
import { calculateDistance } from "../../utils/distanceUtils";
import styles from "./RestaurantCard.styles";

export default function RestaurantCard({
    restaurant,
    userLocation,
    onDelete,
    user
}) {
    const navigation = useNavigation();

    const distance = React.useMemo(() => {
        if (!userLocation || !restaurant.geolocation) {
            return null;
        }
        
        const uLoc = { 
            lat: parseFloat(userLocation.lat || userLocation.latitude), 
            lng: parseFloat(userLocation.lng || userLocation.longitude) 
        };
        const rLoc = { 
            lat: parseFloat(restaurant.geolocation.lat), 
            lng: parseFloat(restaurant.geolocation.lng) 
        };

        if (isNaN(uLoc.lat) || isNaN(rLoc.lat)) return null;

        return calculateDistance(uLoc, rLoc);
    }, [userLocation, restaurant.geolocation]);

    const checkIsOpen = (hours) => {
        if (!hours || !hours.includes(" - ")) return false;

        const [openStr, closeStr] = hours.split(" - ");

        const toMinutes = (t) => {
            const [h, m] = t.split(":").map(Number);
            return h * 60 + m;
        };

        const now = new Date();
        const current = now.getHours() * 60 + now.getMinutes();

        const open = toMinutes(openStr);
        const close = toMinutes(closeStr);

        if (open > close) return current >= open || current <= close;
        return current >= open && current <= close;
    };

    const isOpen = checkIsOpen(restaurant.openingHours);

    const isOwner =
        user &&
        user.role === "restaurant_owner" &&
        String(restaurant.ownerId) === String(user.id);

    const handlePress = () => {
        navigation.navigate("RestaurantDetails", {
            id: restaurant.id || restaurant._id
        });
    };

    const handleDelete = async () => {
        Alert.alert("Delete", "Are you sure?", [
            { text: "Cancel" },
            {
                text: "Delete",
                onPress: async () => {
                    try {
                        await delete_restaurant(restaurant.id);
                        onDelete?.(restaurant.id);
                    } catch (e) {
                        Alert.alert("Error", "Delete failed");
                    }
                }
            }
        ]);
    };

    return (
        <TouchableOpacity
            style={[
                styles.cardWrapper,
                !isOpen && styles.closedWrapper
            ]}
            onPress={handlePress}
        >
            {/* Status badge */}
            <View
                style={[
                    styles.statusBadge,
                    { backgroundColor: isOpen ? "#4caf50" : "#f44336" }
                ]}
            >
                <Text style={styles.statusText}>
                    {isOpen ? "OPEN" : "CLOSED"}
                </Text>
            </View>

            {/* Actions */}
            <View style={styles.actions}>
                {isOwner && (
                    <>
                        <TouchableOpacity onPress={handleDelete}>
                            <Text style={styles.actionBtn}>🗑️</Text>
                        </TouchableOpacity>
                        <TouchableOpacity
                            onPress={() =>
                                navigation.navigate("EditRestaurant", {
                                    id: restaurant.id
                                })
                            }
                        >
                            <Text style={styles.actionBtn}>⚙️</Text>
                        </TouchableOpacity>
                    </>
                )}
            </View>

            {/* Image */}
            {restaurant.imageUrl ? (
                <Image
                    source={{ uri: restaurant.imageUrl }}
                    style={styles.image}
                />
            ) : (
                <View style={styles.imagePlaceholder}>
                    <Text style={styles.imageText}>
                        {restaurant.name?.charAt(0) || "W"}
                    </Text>
                </View>
            )}

            {/* Content */}
            <View
                style={[
                    styles.content,
                    !isOpen && styles.grayscaleContent
                ]}
            >
                <Text style={styles.title}>{restaurant.name}</Text>

                <View style={styles.cuisineBadge}>
                    <Text style={styles.cuisineText}>
                        {restaurant.cuisine}
                    </Text>
                </View>

                {/* Rating */}
                <Text style={styles.rating}>
                    {"★".repeat(restaurant.rating || 0)}
                    {"☆".repeat(5 - (restaurant.rating || 0))}
                </Text>

                {/* Categories */}
                <View style={styles.tags}>
                    {restaurant.categories?.map((cat, i) => (
                        <View key={i} style={styles.tag}>
                            <Text style={styles.tagText}>{cat}</Text>
                        </View>
                    ))}
                </View>

                {/* Meta */}
                <Text style={styles.metaText}>
                    📍 {restaurant.address}
                </Text>

                {distance && (
                    <Text style={styles.metaText}>
                        🏃 {distance} km away
                    </Text>
                )}

                <Text style={styles.metaText}>
                    🕒 {restaurant.openingHours}
                </Text>

                {restaurant.phone && (
                    <Text style={styles.metaText}>
                        📞 {restaurant.phone}
                    </Text>
                )}
            </View>
        </TouchableOpacity>
    );
}