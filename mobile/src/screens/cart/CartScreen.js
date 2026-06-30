import React from "react";
import { View, Text, FlatList, TouchableOpacity, SafeAreaView, StatusBar } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { useCart } from "../../context/CartContext";
import { DELIVERY_FEE } from "../../services/cart_service";
import { getDynamicStyles } from "./CartScreen.styles";
import AppButton from "../../components/common/AppButton";
import { useTheme } from "../../context/ThemeContext";

export default function CartScreen() {
    const navigation = useNavigation();
    const { cartItems, updateQuantity, removeFromCart } = useCart();
    const { colors, isDark } = useTheme();
    const styles = getDynamicStyles(colors, isDark);

    const subtotal = cartItems.reduce((sum, i) => sum + (Number(i.price) * i.quantity), 0);
    const total = subtotal + DELIVERY_FEE;

    const renderItem = ({ item }) => (
        <View style={[styles.item_card, { backgroundColor: colors.surface }]}>
            <View style={{ flex: 1 }}>
                <Text style={[styles.item_name, { color: colors.text }]}>{item.name}</Text>
                <Text style={[styles.item_price, { color: colors.primary }]}>₪{(Number(item.price) * item.quantity).toFixed(2)}</Text>
            </View>
            
            <View style={styles.qty_row}>
                <TouchableOpacity style={styles.qty_btn} onPress={() => updateQuantity(item.id, item.quantity - 1)}>
                    <Text style={styles.qty_btn_text}>−</Text>
                </TouchableOpacity>
                <Text style={[styles.qty_text, { color: colors.text }]}>{item.quantity}</Text>
                <TouchableOpacity style={styles.qty_btn} onPress={() => updateQuantity(item.id, item.quantity + 1)}>
                    <Text style={styles.qty_btn_text}>+</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.remove_btn} onPress={() => removeFromCart(item.id)}>
                    <Text style={[styles.remove_text, { color: colors.danger || 'red' }]}>🗑</Text>
                </TouchableOpacity>
            </View>
        </View>
    );

    return (
        <SafeAreaView style={{ flex: 1, backgroundColor: colors.background }}>
            <StatusBar barStyle={colors.dark ? "light-content" : "dark-content"} backgroundColor={colors.background} />
            
            <View style={[styles.container, { backgroundColor: colors.background }]}>
                <View style={styles.header}>
                    <Text style={[styles.title, { color: colors.text }]}>Cart</Text>
                </View>

                {cartItems.length === 0 ? (
                    <View style={[styles.empty_card, { backgroundColor: colors.surface }]}>
                        <Text style={[styles.empty_title, { color: colors.text }]}>Your cart is empty</Text>
                        <Text style={[styles.empty_text, { color: colors.text_muted }]}>Add items from a restaurant to get started.</Text>
                    </View>
                ) : (
                    <>
                        <FlatList 
                            data={cartItems} 
                            keyExtractor={(i) => i.id.toString()} 
                            renderItem={renderItem} 
                            style={{ flex: 1 }}
                            showsVerticalScrollIndicator={false}
                            contentContainerStyle={{ paddingBottom: 20 }}
                        />
                        
                        <View style={[styles.summary_card, { backgroundColor: colors.surface }]}>
                            <View style={styles.summary_row}>
                                <Text style={[styles.summary_label, { color: colors.text_muted }]}>Subtotal</Text>
                                <Text style={[styles.summary_value, { color: colors.text }]}>₪{subtotal.toFixed(2)}</Text>
                            </View>
                            <View style={styles.summary_row}>
                                <Text style={[styles.summary_label, { color: colors.text_muted }]}>Delivery fee</Text>
                                <Text style={[styles.summary_value, { color: colors.text }]}>₪{DELIVERY_FEE.toFixed(2)}</Text>
                            </View>
                            <View style={[styles.summary_row, styles.total_row]}>
                                <Text style={[styles.total_label, { color: colors.text }]}>Total</Text>
                                <Text style={[styles.total_value, { color: colors.text }]}>₪{total.toFixed(2)}</Text>
                            </View>
                            <AppButton 
                                title="Checkout" 
                                onPress={() => navigation.navigate("Checkout", { 
                                    cart_items: cartItems, 
                                    restaurant_id: cartItems[0]?.restaurant_id,
                                    total_price: total, 
                                    delivery_fee: DELIVERY_FEE 
                                })} 
                            />
                        </View>
                    </>
                )}
            </View>
        </SafeAreaView>
    );
}