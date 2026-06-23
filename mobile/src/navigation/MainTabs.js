import React from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import styles from "./MainTabs.styles";

import HomeScreen from "../screens/home/HomeScreen";
import RestaurantsScreen from "../screens/restaurants/RestaurantsScreen";
import CartScreen from "../screens/cart/CartScreen";
import OrdersScreen from "../screens/orders/OrdersScreen";
import ProfileScreen from "../screens/profile/ProfileScreen";

const Tab = createBottomTabNavigator();

export default function MainTabs() {
    return (
        <Tab.Navigator screenOptions={styles.screen_options}>
            <Tab.Screen name="Home" component={HomeScreen} />
            <Tab.Screen name="Restaurants" component={RestaurantsScreen} />
            <Tab.Screen name="Cart" component={CartScreen} />
            <Tab.Screen name="Orders" component={OrdersScreen} />
            <Tab.Screen name="Profile" component={ProfileScreen} />
        </Tab.Navigator>
    );
}
