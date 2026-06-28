import AsyncStorage from '@react-native-async-storage/async-storage';

const CART_KEY = "cart_items";
export const DELIVERY_FEE = 15;

export async function load_cart() { 
    try { 
        const stored = await AsyncStorage.getItem(CART_KEY);
        return stored ? JSON.parse(stored) : [];
    } catch { 
        return [];
    } 
} 

export async function save_cart(items) {
    await AsyncStorage.setItem(CART_KEY, JSON.stringify(items));
}

export async function add_to_cart(product) {
    const items = await load_cart();
    const existing = items.find(i => i.id === (product.id || product._id));
    if (existing) {
        existing.quantity += 1;
    } else {
        items.push({ 
            id: product.id || product._id, 
            restaurant_id: product.restaurant_id, 
            name: product.name, 
            price: Number(product.price) || 0, 
            quantity: 1 
        });
    } 
    await save_cart(items);
    return items;
} 

export async function update_quantity(item_id, quantity) { 
    const items = await load_cart(); 
    const next = items 
        .map(i => i.id === item_id ? { ...i, quantity: Math.max(1, quantity) } : i) 
        .filter(i => i.quantity > 0);
    await save_cart(next); 
    return next; 
} 

export async function remove_from_cart(item_id) { 
    const items = await load_cart(); 
    const next = items.filter(i => i.id !== item_id); 
    await save_cart(next); 
    return next; 
} 

export async function clear_cart() { 
    await AsyncStorage.removeItem(CART_KEY); 
}