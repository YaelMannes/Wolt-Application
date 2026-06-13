const { randomUUID } = require('crypto');
const IUserModel = require('../interfaces/IUserModel');

class UserModel extends IUserModel {

    // Initializes an empty users storage array and an incremental ID counter.
    constructor() {
        super();
        this.users = [];
    }

    // Registers and saves a new user record.
    createUser(user) {

        // Construct the final user object, enforcing required fields and handling optional fields
        const newUser = {
            id: randomUUID(),
            username: user.username,
            password: user.password,
            name: user.name || null,
            phone: user.phone || null,
            address: user.address || null,
            email: user.email || null,
            image: user.image,
            role: user.role || 'regular',
            geolocation: user.geolocation || { lat: 0, lng: 0 },
            favoriteRestaurants: user.favoriteRestaurants || [],
            favoriteProducts: user.favoriteProducts || []
        };
        
        // Persist the user data to the in memory array
        this.users.push(newUser);
        return newUser;
    }

    // Finds a single user by their unique ID.
    getUserById(id) {
        return this.users.find(user => user.id === String(id));
    }

    // Finds a single user by their unique username (useful for authentication/login).
    findUserByUsername(username) {
        return this.users.find(user => user.username === username);
    }

    // Updates an existing user record.
    updateUser(id, updatedFields) {
        const index = this.users.findIndex(user => user.id === String(id));

        if (index !== -1) {

            // Apply the updates to the existing user object
            this.users[index] = { ...this.users[index], ...updatedFields };
            return this.users[index];
        }
        
        return null;
    }
}

// Export a singleton instance of the user model class.
module.exports = new UserModel();

