import React from "react";
import { View, Text, FlatList, TouchableOpacity, SafeAreaView, StatusBar } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { useCart } from "../../context/CartContext";
import { DELIVERY_FEE, remove_from_cart } from "../../services/cart_service";
import styles from "./CartScreen.styles";
import AppButton from "../../components/common/AppButton";
import { colors } from "../../styles/theme";

export default function CartScreen() {
    const navigation = useNavigation();
    const { cartItems, updateQuantity, removeFromCart } = useCart();

    const subtotal = cartItems.reduce((sum, i) => sum + (Number(i.price) * i.quantity), 0);
    const total = subtotal + DELIVERY_FEE;

    const renderItem = ({ item }) => (
        <View style={styles.item_card}>
            <View style={{ flex: 1 }}>
                <Text style={styles.item_name}>{item.name}</Text>
                <Text style={styles.item_price}>₪{(Number(item.price) * item.quantity).toFixed(2)}</Text>
            </View>
            
            <View style={styles.qty_row}>
                <TouchableOpacity style={styles.qty_btn} onPress={() => updateQuantity(item.id, item.quantity - 1)}>
                    <Text style={styles.qty_btn_text}>−</Text>
                </TouchableOpacity>
                <Text style={styles.qty_text}>{item.quantity}</Text>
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
            <StatusBar barStyle="dark-content" backgroundColor={colors.background} />
            
            <View style={styles.headerContainer}>
                <Text style={styles.title}>Cart</Text>
            </View>

            <View style={styles.container}>
                {cartItems.length === 0 ? (
                    <View style={styles.empty_card}>
                        <Text style={styles.empty_title}>Your cart is empty</Text>
                        <Text style={styles.empty_text}>Add items from a restaurant to get started.</Text>
                    </View>
                ) : (
                    <>
                        <FlatList 
                            data={cartItems} 
                            keyExtractor={(i) => i.id.toString()} 
                            renderItem={renderItem} 
                            showsVerticalScrollIndicator={false}
                            contentContainerStyle={{ paddingBottom: 20 }}
                        />
                        
                        <View style={styles.summary_card}>
                            <View style={styles.summary_row}>
                                <Text style={styles.summary_label}>Subtotal</Text>
                                <Text style={styles.summary_value}>₪{subtotal.toFixed(2)}</Text>
                            </View>
                            <View style={styles.summary_row}>
                                <Text style={styles.summary_label}>Delivery fee</Text>
                                <Text style={styles.summary_value}>₪{DELIVERY_FEE.toFixed(2)}</Text>
                            </View>
                            <View style={[styles.summary_row, styles.total_row]}>
                                <Text style={styles.total_label}>Total</Text>
                                <Text style={styles.total_value}>₪{total.toFixed(2)}</Text>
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