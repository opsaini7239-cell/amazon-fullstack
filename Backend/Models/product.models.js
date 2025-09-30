//product name tittle description
//product discount stock/quantity
//product image category
const db = require('./Config/db.config');
const {DataTypes} = require('sequelize');
const tt = db.define('product',{
    productname:{
        type:DataTypes.STRING,
        allowNull:false
    },
    title:{ 
        type:DataTypes.STRING,
        allowNull:true,
        unique:true
    },
    description:{
        type:DataTypes.STRING,
        allowNull:false
    },
    discount:{
        type:DataTypes.INTEGER,
        allowNull:true  
    },
    stock:{
        type:DataTypes.INTEGER, 
        allowNull:false
    },
    category:{
        type:DataTypes.STRING,  
        allowNull:false
    },
    productimage:{
        type:DataTypes.STRING,  
        allowNull:false
    }
   
});
Product.sync({force:false});
try{
    console.log('product table sync successfull');
}
catch(error){
    console.log('error',error);
}

module.exports = Product;