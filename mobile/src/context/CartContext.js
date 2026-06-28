import React, { createContext, useState, useContext, useEffect } from 'react';
import * as cartService from '../services/cart_service';

const CartContext = createContext();

export const CartProvider = ({ children }) => {
    const [cartItems, setCartItems] = useState([]);

    const refreshCart = async () => {
        const items = await cartService.load_cart();
        setCartItems(items);
    };

    useEffect(() => {
        refreshCart();
    }, []);

    const addToCart = async (product) => {
        const updatedCart = await cartService.add_to_cart(product);
        setCartItems(updatedCart);
    };

    const updateQuantity = async (id, quantity) => {
        await cartService.update_quantity(id, quantity);
        await refreshCart();
    };

    const removeFromCart = async (id) => {
        await cartService.remove_from_cart(id);
        await refreshCart();
    };

    const clearCart = async () => {
        await cartService.clear_cart();
        setCartItems([]);
    };

    return (
    <CartContext.Provider value={{ cartItems, addToCart, updateQuantity, removeFromCart, clearCart }}>
        {children}
    </CartContext.Provider>
    );
};

export const useCart = () => useContext(CartContext);