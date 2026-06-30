import React, { useState, useCallback } from "react"; 
import { View, Text, FlatList, ActivityIndicator, StyleSheet, SafeAreaView, StatusBar } from "react-native"; 
import { useFocusEffect } from "@react-navigation/native"; 
import { get_orders } from "../../services/orders_service"; 
import { useTheme } from "../../context/ThemeContext";
import styles from "./OrdersScreen.styles"; 
import { spacing, radius, typography, shadows } from "../../styles/theme"; 

export default function OrdersScreen() { 
    const { colors, isDark } = useTheme();
    const [orders, set_orders] = useState([]); 
    const [loading, set_loading] = useState(true); 
    const [error, set_error] = useState(""); 

    // Dynamic styles based on theme
    const card_styles = get_card_styles(colors, isDark);

    useFocusEffect(useCallback(() => { 
        load_orders(); 
    }, [])); 

    async function load_orders() { 
        try { 
            set_loading(true); 
            const data = await get_orders(); 
            set_orders(Array.isArray(data) ? data : []); 
        } catch (err) { 
            set_error("Failed to load orders."); 
        } finally { 
            set_loading(false); 
        } 
    } 
    
    function render_order({ item }) { 
        const date = new Date(item.createdAt || item.created_at).toLocaleDateString("he-IL"); 
        const items = item.items || item.products || []; 
        
        return ( 
            <View style={card_styles.card}> 
                <View style={card_styles.header}> 
                    <Text style={card_styles.restaurant}>{item.restaurantName || item.restaurant_name || "Order"}</Text> 
                    <Text style={card_styles.date}>{date}</Text> 
                </View> 
                <View style={card_styles.divider} /> 
                {items.map((p, idx) => ( 
                    <View key={idx} style={card_styles.item_row}> 
                        <Text style={card_styles.item_name}>{p.name} x{p.quantity}</Text> 
                        <Text style={card_styles.item_price}>₪{((p.price || 0) * (p.quantity || 1)).toFixed(2)}</Text> 
                    </View> 
                ))} 
                <Text style={card_styles.total}>Total: ₪{(item.total_price || item.totalPrice || 0).toFixed(2)}</Text> 
            </View> 
        ); 
    } 

    if (loading) return <ActivityIndicator size="large" color={colors.primary} style={{ flex: 1, backgroundColor: colors.background }} />; 

    return ( 
        <SafeAreaView style={[styles.safeArea, { backgroundColor: colors.background }]}> 
            <StatusBar barStyle={isDark ? "light-content" : "dark-content"} backgroundColor={colors.background} />
            
            <View style={[styles.container, { backgroundColor: colors.background }]}> 
                <Text style={[styles.title, { color: colors.text }]}>Previous Orders</Text> 
                {error ? <Text style={{ color: colors.danger }}>{error}</Text> : null} 
                
                {orders.length === 0 && !error ? ( 
                    <View style={[card_styles.card, { borderColor: colors.border }]}> 
                        <Text style={[styles.card_title, { color: colors.text }]}>No orders yet</Text> 
                        <Text style={[styles.card_text, { color: colors.text_muted }]}>Your order history will appear here.</Text> 
                    </View> 
                ) : ( 
                    <FlatList 
                        data={orders} 
                        keyExtractor={(o, i) => o.id || o._id || String(i)} 
                        renderItem={render_order} 
                        showsVerticalScrollIndicator={false}
                        contentContainerStyle={{ paddingBottom: 100 }}
                    /> 
                )} 
            </View> 
        </SafeAreaView> 
    ); 
}

const get_card_styles = (colors, isDark) => StyleSheet.create({ 
    card: { backgroundColor: colors.surface, borderRadius: radius.xl, padding: spacing.lg, marginBottom: spacing.md, borderWidth: 1, borderColor: colors.border, ...shadows.card }, 
    header: { flexDirection: "row", justifyContent: "space-between", marginBottom: spacing.sm }, 
    restaurant: { fontSize: typography.body, fontWeight: "900", color: colors.text }, 
    date: { fontSize: typography.small, color: colors.text_muted }, 
    divider: { height: 1, backgroundColor: isDark ? "#FFFFFF" : colors.border, marginBottom: spacing.sm }, 
    item_row: { flexDirection: "row", justifyContent: "space-between", marginBottom: spacing.xs }, 
    item_name: { fontSize: typography.body, color: colors.text }, 
    item_price: { fontSize: typography.body, color: colors.text, fontWeight: "700" }, 
    total: { fontSize: typography.body, fontWeight: "900", color: colors.primary, textAlign: "right", marginTop: spacing.sm } 
});