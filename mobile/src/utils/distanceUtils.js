/**
 * Calculates the distance between two points in km using the Haversine formula.
 * @param {Object} loc1 - The first location { lat, lng }
 * @param {Object} loc2 - The second location { lat, lng }
 */

export const calculateDistance = (loc1, loc2) => {
    if (!loc1 || !loc2) return null;

    // Earth's radius in km
    const R = 6371;

    const dLat = (loc2.lat - loc1.lat) * (Math.PI / 180);
    const dLon = (loc2.lng - loc1.lng) * (Math.PI / 180);
    
    const a = 
        Math.sin(dLat / 2) * Math.sin(dLat / 2) +
        Math.cos(loc1.lat * (Math.PI / 180)) * Math.cos(loc2.lat * (Math.PI / 180)) * Math.sin(dLon / 2) * Math.sin(dLon / 2);
        
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    
    return (R * c).toFixed(1);
};
