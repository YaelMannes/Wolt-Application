import React, { useState } from "react";
import { View, Text, Alert } from "react-native";
import AppButton from "../../components/common/AppButton";
import { create_order } from "../../services/orders_service";
import styles from "./CheckoutScreen.styles";

function CheckoutScreen({ route, navigation }) {
    const { cart_items = [], restaurant_id = null, total_price = 0 } = route.params || {};
    const [loading, set_loading] = useState(false);

    const handle_place_order = async () => {
        if (!cart_items.length) {
            Alert.alert("Cart is empty", "Please add items before checkout.");
            return;
        }

        try {
            set_loading(true);

            await create_order({
                restaurant_id,
                items: cart_items,
                total_price
            });

            Alert.alert("Order placed", "Your order was placed successfully.");
            navigation.navigate("Orders");
        } catch (error) {
            Alert.alert("Checkout failed", error.message);
        } finally {
            set_loading(false);
        }
    };

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Checkout</Text>
            <Text style={styles.subtitle}>Order summary</Text>

            <View style={styles.summary_card}>
                {cart_items.map((item, index) => (
                    <View key={index} style={styles.item}>
                        <Text style={styles.item_name}>{item.name}</Text>
                        <Text style={styles.item_price}>{item.price} ₪</Text>
                    </View>
                ))}

                <View style={styles.total_box}>
                    <Text style={styles.total_text}>Total:</Text>
                    <Text style={styles.total_price}>{total_price} ₪</Text>
                </View>
            </View>

            <AppButton
                title={loading ? "Placing order..." : "Place order"}
                onPress={handle_place_order}
                disabled={loading}
            />
        </View>
    );
}

export default CheckoutScreen;
