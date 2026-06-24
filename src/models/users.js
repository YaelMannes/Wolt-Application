const mongoose = require('mongoose');
const IUserModel = require('../interfaces/IUserModel');

const userSchema = new mongoose.Schema(
    {
        username: { type: String, required: true, unique: true, trim: true },
        password: { type: String, required: true },
        name: { type: String, default: null },
        phone: { type: String, default: null },
        address: { type: String, default: null },
        email: { type: String, default: null },
        image: { type: String, default: '' },
        role: {
            type: String,
            enum: ['regular', 'restaurant_owner'],
            default: 'regular'
        },
        geolocation: {
            lat: { type: Number, default: 0 },
            lng: { type: Number, default: 0 }
        },
        favoriteRestaurants: { type: [String], default: [] },
        favoriteProducts: { type: [String], default: [] }
    },
    { timestamps: true }
);

userSchema.set('toJSON', {
    virtuals: true,
    versionKey: false,
    transform: function (doc, ret) {
        ret.id = ret._id.toString();
        delete ret._id;
        return ret;
    }
});

const User = mongoose.model('User', userSchema);

class UserModel extends IUserModel {
    async createUser(user) {
        return await User.create(user);
    }

    async getUserById(id) {
        return await User.findById(id);
    }

    async findUserByUsername(username) {
        return await User.findOne({ username });
    }

    async updateUser(id, updatedFields) {
        return await User.findByIdAndUpdate(id, updatedFields, {
            new: true,
            runValidators: true
        });
    }
}

module.exports = new UserModel();