import RestaurantCard from "./RestaurantCard";

// Renders a list of restaurant cards.
function RestaurantList({ restaurants }) {
    if (!restaurants || restaurants.length === 0) {
        return <div className="empty-state">No restaurants found.</div>;
    }

    return (
        <div className="grid restaurant-grid">
            {restaurants.map((restaurant) => (
                <RestaurantCard key={restaurant.id} restaurant={restaurant} />
            ))}
        </div>
    );
}

export default RestaurantList;
