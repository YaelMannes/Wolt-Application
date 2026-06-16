import MenuItemCard from "./MenuItemCard";

// Renders the menu items of a restaurant.
function MenuList({ items, on_add_to_cart, on_delete, isOwner, isRestaurantOpen }) {
    if (!items || items.length === 0) {
        return <div className="empty-state">No menu items found.</div>;
    }

    return (
        <div className="grid menu-grid">
            {items.map((item) => (
                <MenuItemCard
                    key={item.id}
                    item={item}
                    on_add_to_cart={on_add_to_cart} 
                    on_delete={on_delete}
                    isOwner={isOwner}
                    isRestaurantOpen={isRestaurantOpen}
                />
            ))}
        </div>
    );
}

export default MenuList;
