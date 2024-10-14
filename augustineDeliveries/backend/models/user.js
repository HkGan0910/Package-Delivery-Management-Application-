const mongoose = require('mongoose');

/**
 * User Schema
 * @param {String} username - The username of the user
 * @param {String} password - The password of the user
 */
const userSchema = new mongoose.Schema({
    username: {
        type: String,
        required: true,
        validate : {
            validator : function(v) {
                return v.length >= 6;
            },
            message : "Username must be at least 6 characters long!"
        }
    },
    password : {
        type: String,
        required: true,
        validate : {
            validator : function(v) {
                return v.length >= 5 && v.length <= 10;
            },
            message : "Password must be between 5 and 10 characters long!"
        }


    }
});

module.exports = mongoose.model('User', userSchema);