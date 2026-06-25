import React from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { Ionicons } from "@expo/vector-icons"; 
import styles from "./MainTabs.styles";

import HomeScreen from "../screens/home/HomeScreen";
import CartScreen from "../screens/cart/CartScreen";
import OrdersScreen from "../screens/orders/OrdersScreen";
import ProfileScreen from "../screens/profile/ProfileScreen";

export default function MainTabs() {
    
    const Tab = createBottomTabNavigator();

    return (
        <Tab.Navigator screenOptions={styles.screen_options}>
            <Tab.Screen 
                name="Home" 
                component={HomeScreen} 
                options={{ tabBarIcon: ({ color }) => <Ionicons name="home" size={26} color={color} /> }} 
            />
            <Tab.Screen 
                name="Cart" 
                component={CartScreen} 
                options={{ tabBarIcon: ({ color }) => <Ionicons name="cart" size={26} color={color} /> }} 
            />
            <Tab.Screen 
                name="Orders" 
                component={OrdersScreen} 
                options={{ tabBarIcon: ({ color }) => <Ionicons name="receipt" size={26} color={color} /> }} 
            />
            <Tab.Screen 
                name="Profile" 
                component={ProfileScreen} 
                options={{ tabBarIcon: ({ color }) => <Ionicons name="person" size={26} color={color} /> }} 
            />
        </Tab.Navigator>
    );
}