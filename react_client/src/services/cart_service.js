const CART_KEY = "cart_items";

function load_cart() {
    try {
        const stored = localStorage.getItem(CART_KEY);
        return stored ? JSON.parse(stored) : [];
    } catch (err) {
        console.warn("Failed to load cart", err);
        return [];
    }
}

function save_cart(cart_items) {
    try {
        localStorage.setItem(CART_KEY, JSON.stringify(cart_items));
    } catch (err) {
        console.warn("Failed to save cart", err);
    }
}

function triggerCartUpdate() {
    window.dispatchEvent(new Event("cartUpdated"));
}

function add_to_cart(product) {
    const cart_items = load_cart();

    const existing = cart_items.find(
        (item) => item.id === product.id
    );

    if (existing) {
        existing.quantity = (existing.quantity || 1) + 1;
    } else {
        cart_items.push({
            id: product.id,
            restaurantId: product.restaurantId,
            restaurantName: product.restaurantName,
            name: product.name,
            price: Number(product.price) || 0,
            quantity: 1,
        });
    }

    save_cart(cart_items);
    triggerCartUpdate();
    return cart_items;
}

function update_quantity(item_id, quantity) {
    const cart_items = load_cart();
    const next_items = cart_items
        .map((item) =>
            item.id === item_id
                ? { ...item, quantity: Math.max(1, Number(quantity) || 1) }
                : item
        )
        .filter((item) => item.quantity > 0);

    save_cart(next_items);
    triggerCartUpdate();
    return next_items;
}

function remove_from_cart(item_id) {
    const cart_items = load_cart();
    const next_items = cart_items.filter((item) => item.id !== item_id);
    save_cart(next_items);
    triggerCartUpdate();
    return next_items;
}

function clear_cart() {
    save_cart([]);
    triggerCartUpdate();
}

export { load_cart, save_cart, add_to_cart, update_quantity, remove_from_cart, clear_cart };
export const DELIVERY_FEE = 15;
