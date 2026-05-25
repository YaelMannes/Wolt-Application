class IUserModel {
    create(user) {
        throw new Error('Not implemented');
    }

    getById(id) {
        throw new Error('Not implemented');
    }

    findByUsername(username) {
        throw new Error('Not implemented');
    }
}

module.exports = IUserModel;