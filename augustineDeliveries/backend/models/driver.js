const randomstring = require('randomstring');
const mongoose = require('mongoose');

/**
 * Driver Schema
 * @param {String} driver_id - Unique ID for the driver
 * @param {String} driver_name - Name of the driver
 * @param {String} driver_department - Department of the driver
 * @param {String} driver_licence - Licence of the driver
 * @param {Boolean} driver_isActive - Status of the driver
 * @param {Date} driver_createdAt - Date of creation
 * @param {Array} assigned_packages - List of packages assigned to the driver
 */
const driverSchema = new mongoose.Schema({
    driver_id: {
        type: String,
        unique: true,
        default: function() {
            this.driver_id = "D";
            for (let i = 0; i < 4; i++) {
                this.driver_id += Math.floor(Math.random() * 9);
                if (i == 1) {
                    this.driver_id += '-';
                }
            }
            this.driver_id += '-';
            this.driver_id += randomstring.generate({
                length: 3,
                charset: 'alphabetic',
                capitalization: 'uppercase'
            });
            return this.driver_id;

    }
}
    ,
    driver_name: {
        type: String,
        required: true,
        validate : {
            validator : function(v) {
                return /^[a-zA-Z ]+$/.test(v) && (v.length >= 3 && v.length <= 20);
            },
            message : props => `${props.value} is not a valid name!`
        }
        
    },
    driver_department: {
        type: String,
        required: true

    },
    driver_license: {
        type: String,
        required: true,
        validate : {
            validator : function(v) {
                return v.length == 5;
            },
            message : props => `${props.value} is not a valid licence!`
        }

    },
    driver_isActive: {
        type: Boolean,
        default: false
    },
    driver_createdAt: {
        type: Date,
        default: Date.now()
        
    },
    assigned_packages:[{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Package'
    }]

}, {versionKey: false}
);

driverSchema.pre('save', function(next) {
    this.driver_createdAt = Date.now();

    next();
});


module.exports = mongoose.model('Driver', driverSchema);
