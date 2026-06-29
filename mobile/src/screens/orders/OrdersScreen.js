import React, { useState, useCallback } from "react"; 
import { View, Text, FlatList, ActivityIndicator, SafeAreaView, StatusBar } from "react-native"; 
import { useFocusEffect } from "@react-navigation/native"; 
import { get_orders } from "../../services/orders_service"; 
import styles from "./OrdersScreen.styles"; 
import { colors } from "../../styles/theme";

export default function OrdersScreen() { 
    const [orders, set_orders] = useState([]); 
    const [loading, set_loading] = useState(true); 
    const [error, set_error] = useState(""); 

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
            <View style={styles.card}> 
                <View style={styles.header}> 
                    <Text style={styles.restaurant}>{item.restaurantName || item.restaurant_name || "Order"}</Text> 
                    <Text style={styles.date}>{date}</Text> 
                </View> 
                <View style={styles.divider} /> 
                {items.map((p, idx) => ( 
                    <View key={idx} style={styles.item_row}> 
                        <Text style={styles.item_name}>{p.name} x{p.quantity}</Text> 
                        <Text style={styles.item_price}>₪{((p.price || 0) * (p.quantity || 1)).toFixed(2)}</Text> 
                    </View> 
                ))} 
                <Text style={styles.total}>Total: ₪{(item.total_price || item.totalPrice || 0).toFixed(2)}</Text> 
            </View> 
        ); 
    }

    if (loading) return <ActivityIndicator size="large" color={colors.primary} style={{ flex: 1 }} />; 

    return ( 
        <SafeAreaView style={styles.safeArea}> 
            <StatusBar barStyle="dark-content" backgroundColor={colors.background} />
            
            <View style={styles.headerContainer}>
                <Text style={styles.title}>Previous Orders</Text> 
            </View>

            <View style={styles.container}> 
                {error ? <Text style={{ color: colors.danger }}>{error}</Text> : null} 
                
                {orders.length === 0 && !error ? ( 
                    <View style={styles.card}> 
                        <Text style={styles.card_title}>No orders yet</Text> 
                        <Text style={styles.card_text}>Your order history will appear here.</Text> 
                    </View> 
                ) : ( 
                    <FlatList 
                        data={orders} 
                        keyExtractor={(o, i) => o.id || o._id || String(i)} 
                        renderItem={render_order} 
                        showsVerticalScrollIndicator={false}
                        contentContainerStyle={{ paddingBottom: 20 }}
                    /> 
                )} 
            </View>
        </SafeAreaView>
    ); 
}