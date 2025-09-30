const cors = require('cors');
const express = require('express');
const Sequelize = require('./Config/db.config');
const userroutes = require('./Routes/user.routes')

const app = express();

app.use(cors());
app.use(express.json());



db.sync({force:false});
try{
    console.log('database syn succfull');
}
catch(error){
    console.log('error');
}

app.listen(8000,()=>
    console.log("server running a port number 8000")
)
