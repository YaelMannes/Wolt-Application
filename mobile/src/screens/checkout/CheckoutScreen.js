import React, { useState } from "react"; 
import { View, Text, TextInput, ScrollView, Alert, TouchableOpacity } from "react-native"; 
import AppButton from "../../components/common/AppButton"; 
import { clear_cart } from "../../services/cart_service"; 
import { create_order } from "../../services/orders_service"; 
import styles from "./CheckoutScreen.styles"; 
import { colors, spacing } from "../../styles/theme"; 

const MONTHS = Array.from({ length: 12 }, (_, i) => String(i + 1).padStart(2, "0")); 
const YEARS = Array.from({ length: 10 }, (_, i) => String(new Date().getFullYear() + i)); 

export default function CheckoutScreen({ route, navigation }) { 
    const { cart_items = [], restaurant_id = null, total_price = 0 } = route.params || {}; 
    const [address, set_address] = useState(""); const [notes, set_notes] = useState(""); 
    const [id_number, set_id_number] = useState(""); 
    const [card_number, set_card_number] = useState(""); 
    const [exp_month, set_exp_month] = useState(""); 
    const [exp_year, set_exp_year] = useState(""); 
    const [cvv, set_cvv] = useState(""); 
    const [loading, set_loading] = useState(false); 
    
    async function handle_place_order() { 
        if (!address.trim()) { 
            Alert.alert("Error", "Please enter a delivery address."); 
            return; 
        } 
        if (id_number.length < 9) { 
            Alert.alert("Error", "Please enter a valid 9-digit ID number."); 
            return; 
        } 
        if (!card_number || !exp_month || !exp_year || !cvv) { 
            Alert.alert("Error", "Please fill in all payment details."); 
            return; 
        } 
        try { 
            set_loading(true); 
            await create_order({ 
                restaurant_id, items: cart_items, total_price, address: address.trim(), notes: notes.trim() || "None" 
            }); 
            await clear_cart(); 
            Alert.alert("Success! 🎉", "Your order was placed successfully.", [ { text: "View Orders", onPress: () => navigation.navigate("Orders") } ]); 
        } 
        catch (err) { 
            Alert.alert("Failed", err.message); 
        } 
        finally { 
            set_loading(false); 
        } 
    } 
    
    function format_card(val) { 
        let v = val.replace(/\D/g, "").slice(0, 16); 
        const parts = v.match(/.{1,4}/g); 
        return parts ? parts.join(" ") : ""; 
    } 
    
    return ( 
        <ScrollView style={styles.container} contentContainerStyle={{ paddingBottom: 40 }}> 
            <Text style={styles.title}>Checkout</Text> 
            <Text style={styles.subtitle}>Order summary</Text> 

            {/* Summary */} 
            <View style={styles.summary_card}> {cart_items.map((item, idx) => ( 
                <View key={idx} style={styles.item}> 
                    <Text style={styles.item_name}>{item.name} x{item.quantity}</Text> 
                    <Text style={styles.item_price}>₪{(item.price * item.quantity).toFixed(2)}</Text> 
                </View> ))} 
                <View style={styles.total_box}> 
                    <Text style={styles.total_text}>Total:</Text> 
                    <Text style={styles.total_price}>₪{total_price.toFixed(2)}</Text> 
                </View> 
            </View> 

            {/* Delivery */} 
            <View style={styles.section}> 
                <Text style={styles.section_title}>Delivery Details</Text> 
                <TextInput style={styles.input} placeholder="Street, City, Apartment..." value={address} onChangeText={set_address} /> 
                <TextInput style={styles.input} placeholder="Notes for courier (optional)" value={notes} onChangeText={set_notes} /> 
            </View> 

            {/* Payment */} 
            <View style={styles.section}> 
                <Text style={styles.section_title}>Payment Details</Text> 
                <TextInput style={styles.input} placeholder="ID Number (9 digits)" value={id_number} keyboardType="numeric" maxLength={9} onChangeText={v => 
                    set_id_number(v.replace(/\D/g, ""))} /> 
                <TextInput style={styles.input} placeholder="Card Number" value={card_number} keyboardType="numeric" maxLength={19} onChangeText={v => 
                    set_card_number(format_card(v))} /> 
                <View style={{ flexDirection: "row", gap: spacing.sm }}> 
                    <View style={{ flex: 1 }}> 
                        <Text style={styles.label}>Month</Text> 
                        <View style={styles.picker_row}> {MONTHS.map(m => ( 
                            <TouchableOpacity key={m} style={[styles.picker_chip, exp_month === m && styles.picker_chip_active]} onPress={() => set_exp_month(m)}> 
                                <Text style={exp_month === m ? styles.chip_text_active : styles.chip_text}>{m}</Text> 
                            </TouchableOpacity> ))} 
                        </View> 
                    </View> 
                    <View style={{ flex: 1 }}> 
                        <Text style={styles.label}>Year</Text> 
                        <View style={styles.picker_row}> {YEARS.map(y => ( 
                            <TouchableOpacity key={y} style={[styles.picker_chip, exp_year === y && styles.picker_chip_active]} onPress={() => set_exp_year(y)}> 
                                <Text style={exp_year === y ? styles.chip_text_active : styles.chip_text}>{y}</Text> 
                            </TouchableOpacity> ))} 
                        </View> 
                    </View> 
                </View> 
                <TextInput style={styles.input} placeholder="CVV" value={cvv} keyboardType="numeric" maxLength={3} secureTextEntry onChangeText={set_cvv} /> 
            </View> 
            <AppButton title={loading ? "Placing order..." : "Pay & Place Order"} onPress={handle_place_order} disabled={loading} /> 
        </ScrollView> 
    ); 
}
