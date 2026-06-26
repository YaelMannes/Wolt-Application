import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { useAuth } from "../context/AuthContext";
import styles from "./AppNavigator.styles";

import LoginScreen from "../screens/auth/LoginScreen";
import RegisterScreen from "../screens/auth/RegisterScreen";
import MainTabs from "./MainTabs";
import RestaurantDetailsScreen from "../screens/restaurants/RestaurantDetailsScreen";
import AddRestaurantScreen from "../screens/restaurants/AddRestaurantScreen";
import EditRestaurantScreen from "../screens/restaurants/EditRestaurantScreen";
import AddProductScreen from "../screens/products/AddProductScreen";
import EditProductScreen from "../screens/products/EditProductScreen";


const Stack = createNativeStackNavigator();

export default function AppNavigator() {
    const { user } = useAuth();

    return (
        <Stack.Navigator screenOptions={styles.screen_options}>
            {user ? (
                <>
                    <Stack.Screen name="Main" component={MainTabs} options={styles.hidden_header} />
                    <Stack.Screen name="RestaurantDetails" component={RestaurantDetailsScreen} />
                    <Stack.Screen 
                        name="AddRestaurant" 
                        component={AddRestaurantScreen} 
                        options={{ title: 'Add New Restaurant' }} 
                    />
                    <Stack.Screen 
                        name="EditRestaurant" 
                        component={EditRestaurantScreen} 
                        options={{ title: 'Edit Restaurant' }} 
                    />
                    <Stack.Screen 
                        name="AddProduct" 
                        component={AddProductScreen} 
                        options={{ title: 'Add New Product' }} 
                    />
                    <Stack.Screen 
                        name="EditProduct" 
                        component={EditProductScreen} 
                        options={{ title: 'Edit Product' }} 
                    />
                </>
            ) : (
                <>
                    <Stack.Screen name="Login" component={LoginScreen} options={styles.login_header} />
                    <Stack.Screen name="Register" component={RegisterScreen} options={styles.register_header} />
                </>
            )}
        </Stack.Navigator>
    );
}
