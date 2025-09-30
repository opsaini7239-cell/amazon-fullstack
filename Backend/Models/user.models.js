// name, email, password, phone number,profile picture
const db = require('../Config/db.config');
const {DataTypes} = require('sequelize');

const user = db.define('User',{
    name:{
        type:DataTypes.STRING,
        allowNull:true
    },
    email:{
        type:DataTypes.STRING,
        allowNull:true,
        unique:true
    },
    password:{
        type:DataTypes.STRING,
        allowNull:false
    },
    phoneNumber:{
        type:DataTypes.INTEGER,
        allowNull:false
    },
    profilePic:{
        type:DataTypes.STRING,
        allowNull:true
    }
});
user.sync({force:false});
try{
    console.log('user table sync successfull');
}
catch(error){
    console.log('error',error);
}

module.exports = user;