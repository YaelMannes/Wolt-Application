class IUserModel {
    createUser(user) {
        throw new Error('Not implemented');
    }

    getUserById(id) {
        throw new Error('Not implemented');
    }

    findUserByUsername(username) {
        throw new Error('Not implemented');
    }
}

module.exports = IUserModel;
