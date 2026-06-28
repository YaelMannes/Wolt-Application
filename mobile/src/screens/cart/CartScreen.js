import React, { useState, useCallback } from "react";
import { View, Text, FlatList, TouchableOpacity, Alert } from "react-native";
import { useFocusEffect, useNavigation } from "@react-navigation/native";
import { load_cart, update_quantity, remove_from_cart, clear_cart, DELIVERY_FEE } from "../../services/cart_service";
import styles from "./CartScreen.styles";
import AppButton from "../../components/common/AppButton";
import { colors, spacing, radius, typography } from "../../styles/theme";

export default function CartScreen() {
    const navigation = useNavigation(); 
    const [cart_items, set_cart_items] = useState([]); 
    useFocusEffect( useCallback(() => { 
        load_cart().then(set_cart_items); 
    }, []) );

    async function handle_increase(id) { 
        const item = cart_items.find(i => i.id === id);
        if (!item) return; 
        const next = await update_quantity(id, item.quantity + 1); 
        set_cart_items(next); 
    } 

    async function handle_decrease(id) { 
        const item = cart_items.find(i => i.id === id); 
        if (!item || item.quantity <= 1) return; 
        const next = await update_quantity(id, item.quantity - 1); 
        set_cart_items(next); 
    } 
    
    async function handle_remove(id) { 
        const next = await remove_from_cart(id); 
        set_cart_items(next); 
    } 

    async function handle_clear() { 
        Alert.alert("Clear Cart", "Are you sure?", [ { text: "Cancel", style: "cancel" }, { text: "Clear", style: "destructive", onPress: async () => {
            await clear_cart(); set_cart_items([]); 
        }} ]); 
    } 

    const subtotal = cart_items.reduce((sum, i) => sum + i.price * i.quantity, 0); 
    const total = subtotal + DELIVERY_FEE; 
    function render_item({ item }) {
    return ( 
        <View style={styles.item_card}> 
            <View style={{ flex: 1 }}> 
                <Text style={styles.item_name}>{item.name}</Text> 
                <Text style={styles.item_price}>₪{(item.price * item.quantity).toFixed(2)}</Text> 
            </View> 
            <View style={styles.qty_row}> 
                <TouchableOpacity style={styles.qty_btn} onPress={() => handle_decrease(item.id)}> 
                    <Text style={styles.qty_btn_text}>−</Text> 
                </TouchableOpacity> 
                <Text style={styles.qty_text}>{item.quantity}</Text> 
                <TouchableOpacity style={styles.qty_btn} onPress={() => handle_increase(item.id)}> 
                    <Text style={styles.qty_btn_text}>+</Text> 
                </TouchableOpacity> 
                <TouchableOpacity style={styles.remove_btn} onPress={() => handle_remove(item.id)}> 
                    <Text style={styles.remove_text}>🗑</Text> 
                </TouchableOpacity> 
            </View> 
        </View> ); } 
        return ( 
            <View style={styles.container}> 
                <View style={styles.header}> 
                    <Text style={styles.title}>Cart</Text> 
                    {cart_items.length > 0 && ( 
                    <TouchableOpacity onPress={handle_clear}> 
                        <Text style={{ color: colors.danger, fontWeight: "700" }}>Clear all</Text> 
                    </TouchableOpacity> )} 
                </View> {cart_items.length === 0 ? ( 
                <View style={styles.empty_card}> 
                    <Text style={styles.empty_title}>Your cart is empty</Text> 
                    <Text style={styles.empty_text}>Add items from a restaurant to get started.</Text> 
                </View> ) : ( <> 
                <FlatList data={cart_items} keyExtractor={i => i.id} renderItem={render_item} style={{ flex: 1 }} /> 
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
                    <AppButton title="Checkout" onPress={() => navigation.navigate("Checkout", { cart_items, restaurant_id: cart_items[0]?.restaurant_id, total_price: total })} /> 
                </View> </> )} 
            </View> ); 
}
