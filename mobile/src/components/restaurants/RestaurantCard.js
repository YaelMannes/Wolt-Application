import React from "react";
import { View, Text, TouchableOpacity, Image, Alert, Pressable, Platform } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { delete_restaurant } from "../../services/restaurants_service";
import { calculateDistance } from "../../utils/distanceUtils";
import { useAuth } from "../../context/AuthContext";
import { toggle_favorite } from "../../services/restaurants_service";
import { getDynamicStyles } from "./RestaurantCard.styles";
import { useTheme } from "../../context/ThemeContext";

export default function RestaurantCard({ restaurant, userLocation, onDelete, user }) {
    const navigation = useNavigation();
    const { updateUser } = useAuth();
    const { colors, isDark } = useTheme();
    const styles = getDynamicStyles(colors, isDark);

    const distance = React.useMemo(() => {
        if (!userLocation || !restaurant.geolocation) {
            return null;
        }

        const uLoc = { lat: parseFloat(userLocation.lat || userLocation.latitude), lng: parseFloat(userLocation.lng || userLocation.longitude) };
        const rLoc = { lat: parseFloat(restaurant.geolocation.lat), lng: parseFloat(restaurant.geolocation.lng) };
        
        if (isNaN(uLoc.lat) || isNaN(rLoc.lat)) {
            return null;
        }

        return calculateDistance(uLoc, rLoc);
    }, [userLocation, restaurant.geolocation]);

    const checkIsOpen = (hours) => {
        if (!hours || !hours.includes(" - ")) return false;
        const [openStr, closeStr] = hours.split(" - ");
        const toMinutes = (t) => { const [h, m] = t.split(":").map(Number); return h * 60 + m; };
        const now = new Date();
        const current = now.getHours() * 60 + now.getMinutes();
        const open = toMinutes(openStr);
        const close = toMinutes(closeStr);
        return open > close ? (current >= open || current <= close) : (current >= open && current <= close);
    };

    const isOpen = checkIsOpen(restaurant.openingHours);
    const isOwner = user && user.role === "restaurant_owner" && String(restaurant.ownerId) === String(user.id);
    const restaurantId = React.useMemo(() => restaurant.id || restaurant._id, [restaurant]);

    const handlePress = () => navigation.navigate("RestaurantDetails", { id: restaurantId });

    const [isFavorite, setIsFavorite] = React.useState(
        user?.favoriteRestaurants?.includes(restaurantId) || false
    );

    React.useEffect(() => {
        const isFav = user?.favoriteRestaurants?.includes(restaurantId) || false;
        setIsFavorite(isFav);
    }, [user?.favoriteRestaurants, restaurantId]);


    const toggleFavorite = async () => {
        if (!user) {
            Alert.alert("Error", "Please login to save favorites!");
            return;
        }

        const newStatus = !isFavorite;
        setIsFavorite(newStatus);

        try {
            const newFavorites = newStatus 
                ? [...(user.favoriteRestaurants || []), restaurantId]
                : user.favoriteRestaurants.filter(id => id !== restaurantId);
            
            const updatedUser = await toggle_favorite(user.id, newFavorites);
            
            updateUser(updatedUser);
        } catch (err) {
            setIsFavorite(!newStatus);
            Alert.alert("Error", "Failed to update favorites.");
        }
    };

    const handleDelete = async () => {
        if (Platform.OS === "web") {
            if (window.confirm("Are you sure you want to delete this restaurant?")) {
                try {
                    await delete_restaurant(restaurantId);
                    onDelete?.(restaurantId);
                } catch (e) {
                    window.alert("Failed to delete restaurant");
                }
            }
        } else {
            Alert.alert("Delete", "Are you sure you want to delete this restaurant?", [
                { text: "Cancel", style: "cancel" },
                {
                    text: "Delete",
                    style: "destructive",
                    onPress: async () => {
                        try {
                            await delete_restaurant(restaurantId);
                            onDelete?.(restaurantId);
                        } catch (e) {
                            Alert.alert("Error", "Failed to delete restaurant");
                        }
                    }
                }
            ]);
        }
    };

    return (
        <View style={[styles.cardWrapper, { backgroundColor: colors.surface }, !isOpen && styles.grayscaleCard]}>
            <Pressable 
                style={({ pressed }) => [{ opacity: pressed ? 0.7 : 1 }]} 
                onPress={handlePress}
                pointerEvents="box-only"
            >
                <View style={[styles.statusBadge, { backgroundColor: isOpen ? "#4caf50" : "#f44336" }]}>
                    <Text style={styles.statusText}>{isOpen ? "OPEN" : "CLOSED"}</Text>
                </View>

                {restaurant.imageUrl ? (
                    <Image 
                        source={{ uri: restaurant.imageUrl }} 
                        style={[styles.image, !isOpen && styles.grayscaleImage]} 
                    />
                ) : (
                    <View style={[styles.imagePlaceholder, !isOpen && styles.grayscaleImage]}>
                        <Text style={styles.imageText}>{restaurant.name?.charAt(0) || "W"}</Text>
                    </View>
                )}

                <View style={[styles.content, !isOpen && styles.grayscaleContent]}>
                    <Text style={[styles.title, { color: colors.text }]}>{restaurant.name}</Text>
                    <View style={styles.cuisineBadge}><Text style={styles.cuisineText}>{restaurant.cuisine}</Text></View>
                    <Text style={styles.rating}>{"★".repeat(restaurant.rating || 0)}{"☆".repeat(5 - (restaurant.rating || 0))}</Text>
                    
                    <View style={styles.tags}>
                        {restaurant.categories?.map((cat, i) => (
                            <View key={i} style={styles.tag}><Text style={styles.tagText}>{cat}</Text></View>
                        ))}
                    </View>

                    <Text style={[styles.metaText, { color: colors.text_muted }]}>📍 {restaurant.address}</Text>
                    {distance && <Text style={[styles.metaText, { color: colors.text_muted }]}>🏃 {distance} km away</Text>}
                    <Text style={[styles.metaText, { color: colors.text_muted }]}>🕒 {restaurant.openingHours}</Text>
                    {restaurant.phone && <Text style={[styles.metaText, { color: colors.text_muted }]}>📞 {restaurant.phone}</Text>}
                </View>
            </Pressable>

            <View style={styles.actions} pointerEvents="auto">
                <TouchableOpacity activeOpacity={0.6} style={[styles.actionButton, { backgroundColor: colors.background + 'cc' }]} onPress={toggleFavorite}>
                    <Text style={styles.actionText}>{isFavorite ? "❤️" : "🤍"}</Text>
                </TouchableOpacity>
                {isOwner && (
                    <>
                        <TouchableOpacity activeOpacity={0.6} style={[styles.actionButton, { backgroundColor: colors.background + 'cc' }]} onPress={handleDelete}>
                            <Text style={styles.actionText}>🗑️</Text>
                        </TouchableOpacity>
                        <TouchableOpacity activeOpacity={0.6} style={[styles.actionButton, { backgroundColor: colors.background + 'cc' }]} onPress={() => navigation.navigate("EditRestaurant", { restaurant })}>
                            <Text style={styles.actionText}>⚙️</Text>
                        </TouchableOpacity>
                    </>
                )}
            </View>
        </View>
    );
}