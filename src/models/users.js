const IUserModel = require('../interfaces/IUserModel');

class UserModel extends IUserModel {
    constructor() {
        super();
        this.users = [];
    }

    createUser(user) {}

    getUserById(id) {}

    findUserByUsername(username) {}
}

module.exports = new UserModel();

