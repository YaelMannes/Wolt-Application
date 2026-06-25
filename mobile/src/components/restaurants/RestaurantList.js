import React from "react";
import { FlatList, View, Text } from "react-native";
import RestaurantCard from "./RestaurantCard";
import styles from "./RestaurantList.styles";

// Displays the list of restaurants using FlatList
export default function RestaurantList({ restaurants, onDelete, userLocation, user }) {
    
    // Handle empty state
    if (!restaurants || restaurants.length === 0) {
        return (
            <View style={styles.emptyContainer}>
                <Text style={styles.emptyText}>No restaurants found.</Text>
            </View>
        );
    }

    return (
        <FlatList
            data={restaurants}
            // תיקון: בדיקה אם קיים _id או id
            keyExtractor={(item) => (item._id || item.id).toString()}
            renderItem={({ item }) => (
                <RestaurantCard 
                    restaurant={item}
                    userLocation={userLocation}
                    onDelete={onDelete}
                    user={user}
                />
            )}
            contentContainerStyle={styles.listContent}
        />
    );
}