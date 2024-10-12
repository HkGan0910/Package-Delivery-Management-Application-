const randomstring = require('randomstring');
const mongoose = require('mongoose');
const Driver = require('./driver');

/** 
 * Package Schema
 * @param {String} package_id - The unique package ID
 * @param {String} package_title - The title of the package
 * @param {Number} package_weight - The weight of the package
 * @param {String} package_destination - The destination of the package
 * @param {String} description - The description of the package
 * @param {Boolean} isAllocated - The status of the package
 * @param {String} driver_id - The ID of the driver assigned to the package
 * @param {Date} createdAt - The date of creation
 */
packageSchema = new mongoose.Schema({
    package_id: {
        type: String,
        unique: true,
        default: function() {
            this.package_id = "P";
            this.package_id += randomstring.generate({
                length: 2,
                charset: 'alphabetic',
                capitalization: 'uppercase'
            });
            this.package_id += '-GG-';
            for (let i = 0; i < 3; i++) {
                this.package_id += Math.floor(Math.random() * 9);
            }
            return this.package_id;
        }
    },
    package_title: {
        type: String,
        required: true,
        validate : {
            validator : function(v) {
                return /^[a-zA-Z ]+$/.test(v) && (v.length >= 3 && v.length <= 15);
            },
            message : props => `${props.value} is not a valid title!`
        }
    },
    package_weight: {
        type: Number,
        required: true,
        validate : {
            validator : function(v) {
                return v > 0;
            },
            message : props => `${props.value} is not a valid weight!`
        }

    },
    package_destination: {
        type: String,
        required: true,
        validate : {
            validator : function(v) {
                return /^[a-zA-Z ]+$/.test(v) && (v.length >= 5 && v.length <= 15);
            },
            message : props => `${props.value} is not a valid destination!`
        }
    },
    package_description: {
        type: String,
        required: false,
        validate : {
            validator : function(v) {
                return v.length >= 0 && v.length <= 30;
            },
            message : props => `${props.value} is not a valid description!`
        }
    },
    package_isAllocated: {
        type: Boolean,
        required: true
    },
    driver_id: {
        type: String,
        required: true,
        validate : {
            validator : async function(v) {
                if (v.length != 10){
                const driver = await Driver.findOne({_id: v });
                
                return driver
                }
                else {
                    const driver2 = await Driver.findOne({driver_id: v });
                    return driver2;
                }
            },
            message : props => `${props.value} is not a valid driver ID!`
        }
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
});

packageSchema.pre('save', function(next) {
    this.createdAt = Date.now();
    next();
});

module.exports = mongoose.model('Package', packageSchema);

