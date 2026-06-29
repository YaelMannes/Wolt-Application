import React from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { Ionicons } from "@expo/vector-icons"; 
import { useCart } from "../context/CartContext";
import styles from "./MainTabs.styles";

import HomeScreen from "../screens/home/HomeScreen";
import CartScreen from "../screens/cart/CartScreen";
import OrdersScreen from "../screens/orders/OrdersScreen";
import ProfileScreen from "../screens/profile/ProfileScreen";
import RestaurantDetailsScreen from "../screens/restaurants/RestaurantDetailsScreen";
import CheckoutScreen from "../screens/checkout/CheckoutScreen";

const Tab = createBottomTabNavigator();
const HomeStack = createNativeStackNavigator();
const CartStack = createNativeStackNavigator();

function CartStackScreen() {
  return (
    <CartStack.Navigator>
      <CartStack.Screen name="CartMain" component={CartScreen} options={{ headerShown: false }} />
      <CartStack.Screen name="Checkout" component={CheckoutScreen} />
    </CartStack.Navigator>
  );
}

function HomeStackScreen() {
  return (
    <HomeStack.Navigator>
            <HomeStack.Screen name="HomeMain" component={HomeScreen} options={{ headerShown: false }} />
            <HomeStack.Screen name="RestaurantDetails" component={RestaurantDetailsScreen} options={{ title: 'Restaurant' }} />
        </HomeStack.Navigator>
    );
}

export default function MainTabs() {
    const { cartItems } = useCart();
    const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);

    return (
        <Tab.Navigator screenOptions={styles.screen_options}>
            <Tab.Screen 
                name="Home" 
                component={HomeStackScreen} 
                options={{ tabBarIcon: ({ color }) => <Ionicons name="home" size={26} color={color} />,
                headerShown: false
                }} 
            />
            <Tab.Screen 
                name="Cart" 
                component={CartStackScreen} 
                options={{ tabBarIcon: ({ color }) => <Ionicons name="cart" size={26} color={color} />,
                            tabBarBadge: totalItems > 0 ? totalItems : null,
                            tabBarBadgeKey: totalItems
                        }} 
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