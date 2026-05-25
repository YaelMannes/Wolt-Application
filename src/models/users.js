const IUserModel = require('../interfaces/IUserModel');

class UserModel extends IUserModel {
    constructor() {
        super();
        this.users = [];
    }

    create(user) {}

    getById(id) {}

    findByUsername(username) {}
}

module.exports = new UserModel();
