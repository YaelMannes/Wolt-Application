import RestaurantCard from "./RestaurantCard";

// Renders a list of restaurant cards with delete functionality..
function RestaurantList({ restaurants, onDelete, userLocation, children }) {
    if (!restaurants || restaurants.length === 0) {
        return <div className="empty-state">No restaurants found.</div>;
    }

    return (
        <div className="grid restaurant-grid">
            {restaurants.map((restaurant) => (
                <RestaurantCard 
                    key={restaurant.id}
                    restaurant={restaurant}
                    userLocation={userLocation}
                    onDelete={onDelete}
                />
            ))}
            {children}
        </div>
    );
}

export default RestaurantList;
