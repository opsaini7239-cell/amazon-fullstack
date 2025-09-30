// product id --> product table (name titlte descount)
// user id --> user table (name ,email password,)
// quantity
const db = require('../Config/db.config');
const {DataTypes} = require('sequelize');
const user = require('./user.model');
const tt = require('./product.model');

const cart = db.define('cart',{ 
    
    quantity:{
        type:DataTypes.INTEGER,
        allowNull:false,
        defaultvalue:1
    }
});
// user moping with cart store a userid
user.hasMany(cart,{foreignkey:'userid'});
cart.belongsTo(user,{foreignkey:'userid'});
// product maping with cart to fetch a data of product
product.hasMany(cart,{foreignkey:'productid'});
cart.belongsTo(product,{foreignkey:'productid'});


module.exports = cart;