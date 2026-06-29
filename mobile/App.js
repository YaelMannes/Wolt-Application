import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { AuthProvider } from "./src/context/AuthContext";
import { CartProvider } from "./src/context/CartContext";
import { ThemeProvider } from "./src/context/ThemeContext";
import AppNavigator from "./src/navigation/AppNavigator";

export default function App() {
    return (
        <AuthProvider>
            <CartProvider>
                <ThemeProvider>
                    <NavigationContainer>
                    <AppNavigator />
                </NavigationContainer>
                </ThemeProvider>
            </CartProvider>
        </AuthProvider>
    );
}
