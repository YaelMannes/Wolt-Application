import React, { useState } from "react"; 
import { View, Text, TextInput, ScrollView, Alert, TouchableOpacity, Platform } from "react-native"; 
import AppButton from "../../components/common/AppButton"; 
import { clear_cart } from "../../services/cart_service"; 
import { create_order } from "../../services/orders_service"; 
import { useCart } from "../../context/CartContext";
import styles from "./CheckoutScreen.styles"; 
import { spacing } from "../../styles/theme"; 
import { Ionicons } from "@expo/vector-icons";
import { useTheme } from "../../context/ThemeContext";

function show_alert(title, message, onPress) {
    if (Platform.OS === "web") {
        window.alert(`${title}\n${message}`);
        if (onPress) onPress();
    } else {
        Alert.alert(title, message, [{ text: "OK", onPress: () => setTimeout(() => navigation.navigate("Orders"), 100) }]);
    }
}

const MONTHS = Array.from({ length: 12 }, (_, i) => String(i + 1).padStart(2, "0")); 
const YEARS = Array.from({ length: 10 }, (_, i) => String(new Date().getFullYear() + i)); 

export default function CheckoutScreen({ route, navigation }) { 
    const { cart_items = [], restaurant_id = null, total_price = 0, delivery_fee = 0 } = route.params || {}; 
    const { removeFromCart } = useCart();
    const { clearCart } = useCart();
    const { colors, isDark } = useTheme();

    const [address, set_address] = useState(""); 
    const [notes, set_notes] = useState(""); 
    const [id_number, set_id_number] = useState(""); 
    const [card_number, set_card_number] = useState(""); 
    const [exp_month, set_exp_month] = useState(""); 
    const [exp_year, set_exp_year] = useState(""); 
    const [cvv, set_cvv] = useState(""); 
    const [loading, set_loading] = useState(false); 
    
    async function handle_place_order() {
        if (!address.trim()) { 
            show_alert("Error", "Please enter a delivery address."); 
            return; 
        } 
        if (id_number.length < 9) { 
            show_alert("Error", "Please enter a valid 9-digit ID number."); 
            return; 
        } 
        if (!card_number || !exp_month || !exp_year || !cvv) { 
            show_alert("Error", "Please fill in all payment details."); 
            return; 
        } 
        try { 
            set_loading(true); 
            await create_order({
                restaurantId: restaurant_id,
                products: cart_items.map(item => ({
                    productId: item.id,
                    quantity: item.quantity
                })),
                deliveryAddress: address.trim(),
                notes: notes.trim() || "None"
            });
            await clearCart();
            show_alert("✅ Order Placed!", "Your order is on its way! 🛵", () => {
                navigation.popToTop();
                navigation.navigate("Orders");
            });
        } catch (err) { 
            show_alert("Failed", err.message);
        } finally { 
            set_loading(false); 
        } 
    } 
    
    function format_card(val) { 
        let v = val.replace(/\D/g, "").slice(0, 16); 
        const parts = v.match(/.{1,4}/g); 
        return parts ? parts.join(" ") : ""; 
    } 
    
    return ( 
        <ScrollView style={[styles.container, { backgroundColor: colors.background }]} contentContainerStyle={{ paddingBottom: 150 }}> 
            <Text style={[styles.title, { color: colors.text }]}>Checkout</Text> 
            <Text style={[styles.subtitle, { color: colors.text_muted }]}>Order summary</Text>

            {/* Summary */} 
            <View style={[styles.summary_card, { backgroundColor: colors.surface }]}> 
                {cart_items.map((item, idx) => ( 
                    <View key={idx} style={styles.item}> 
                        <Text style={[styles.item_name, { color: colors.text }]}>{item.name} x{item.quantity}</Text> 
                        <Text style={[styles.item_price, { color: colors.primary }]}>₪{(item.price * item.quantity).toFixed(2)}</Text> 
                    </View> 
                ))} 
                <View style={styles.item}>
                    <Text style={[styles.item_name, { color: colors.text_muted }]}>Delivery Fee</Text>
                    <Text style={[styles.item_price, { color: colors.text }]}>₪{delivery_fee.toFixed(2)}</Text>
                </View>
                <View style={styles.total_box}> 
                    <Text style={[styles.total_text, { color: colors.text }]}>Total:</Text> 
                    <Text style={[styles.total_price, { color: colors.primary }]}>₪{total_price.toFixed(2)}</Text> 
                </View> 
            </View> 

            {/* Delivery */} 
            <View style={[styles.section, { backgroundColor: colors.surface }]}>
                <Text style={[styles.section_title, { color: colors.text }]}>
                    <Ionicons name="location" size={18} color={colors.primary} /> Delivery Address
                </Text>
                <TextInput 
                    style={[styles.input, { backgroundColor: colors.background, color: colors.text, borderColor: colors.border }]} 
                    placeholder="Street, City, Apartment..." 
                    placeholderTextColor={colors.text_muted}
                    value={address} 
                    onChangeText={set_address} 
                />
                <TextInput
                    style={[styles.input, { backgroundColor: colors.background, color: colors.text, borderColor: colors.border }]}
                    placeholder="Notes for courier (optional)"
                    placeholderTextColor={colors.text_muted}
                    value={notes}
                    onChangeText={set_notes}
                />
            </View>

            {/* Payment */} 
            <View style={[styles.section, { backgroundColor: colors.surface }]}>
                <Text style={[styles.section_title, { color: colors.text }]}>
                    <Ionicons name="card" size={18} color={colors.primary} /> Payment
                </Text>
                <TextInput 
                    style={[styles.input, { backgroundColor: colors.background, color: colors.text, borderColor: colors.border }]} 
                    placeholder="ID Number (9 digits)" 
                    placeholderTextColor={colors.text_muted} 
                    value={id_number} 
                    keyboardType="numeric" maxLength={9} 
                    onChangeText={v => set_id_number(v.replace(/\D/g, ""))} 
                /> 
                <TextInput 
                    style={[styles.input, { backgroundColor: colors.background, color: colors.text, borderColor: colors.border }]} 
                    placeholder="Card Number" 
                    placeholderTextColor={colors.text_muted}
                    value={card_number} 
                    keyboardType="numeric" maxLength={19} 
                    onChangeText={v => set_card_number(format_card(v))} 
                /> 
                
                <View style={{ flexDirection: "row", gap: spacing.sm }}> 
                    <View style={{ flex: 1 }}> 
                        <Text style={[styles.label, { color: colors.text }]}>Month</Text> 
                        <View style={styles.picker_row}> 
                            {MONTHS.map(m => ( 
                                <TouchableOpacity 
                                    key={m} 
                                    style={[
                                        styles.picker_chip, 
                                        exp_month === m && styles.picker_chip_active, 
                                        { backgroundColor: exp_month === m ? colors.primary : colors.background }
                                    ]} 
                                    onPress={() => set_exp_month(m)}
                                > 
                                    <Text style={exp_month === m ? styles.chip_text_active : [styles.chip_text, { color: colors.text }]}>{m}</Text> 
                                </TouchableOpacity> 
                            ))} 
                        </View> 
                    </View> 
                    <View style={{ flex: 1 }}> 
                        <Text style={[styles.label, { color: colors.text }]}>Year</Text> 
                        <View style={styles.picker_row}> 
                            {YEARS.map(y => ( 
                                <TouchableOpacity 
                                    key={y} 
                                    style={[
                                        styles.picker_chip, 
                                        exp_year === y && styles.picker_chip_active, 
                                        { backgroundColor: exp_year === y ? colors.primary : colors.background }
                                    ]} 
                                    onPress={() => set_exp_year(y)}
                                > 
                                    <Text style={exp_year === y ? styles.chip_text_active : [styles.chip_text, { color: colors.text }]}>{y}</Text> 
                                </TouchableOpacity> 
                            ))} 
                        </View> 
                    </View> 
                </View> 
                
                <TextInput 
                    style={[styles.input, { backgroundColor: colors.background, color: colors.text, borderColor: colors.border }]} 
                    placeholder="CVV" 
                    placeholderTextColor={colors.text_muted}
                    value={cvv} 
                    keyboardType="numeric" maxLength={3} 
                    secureTextEntry 
                    onChangeText={set_cvv} 
                /> 
            </View> 
            
            <AppButton 
                title={loading ? "Placing order..." : "Pay & Place Order"} 
                onPress={handle_place_order}
                disabled={loading || cart_items.length === 0}
            /> 
        </ScrollView> 
    ); 
}
