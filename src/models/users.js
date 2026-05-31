const IUserModel = require('../interfaces/IUserModel');

class UserModel extends IUserModel {

    // Initializes an empty users storage array and an incremental ID counter.
    constructor() {
        super();
        this.users = [];
        this.idCounter = 0;
    }

    // Registers and saves a new user record.
    createUser(user) {
        // Construct the final user object, enforcing required fields and handling optional fields
        const newUser = {
            id: ++this.idCounter,
            username: user.username,
            password: user.password,
            name: user.name || null,
            phone: user.phone || null,
            address: user.address || null,
            email: user.email || null
        };
        // Persist the user data to the in memory array
        this.users.push(newUser);
        return newUser;
    }

    // Finds a single user by their unique sequential ID.
    getUserById(id) {
        return this.users.find(user => user.id === parseInt(id));
    }

    // Finds a single user by their unique username (useful for authentication/login).
    findUserByUsername(username) {
        return this.users.find(user => user.username === username);
    }
}

// Export a singleton instance of the user model class.
module.exports = new UserModel();

