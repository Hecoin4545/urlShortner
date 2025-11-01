const express = require('express');
const db = require('./db/db');
const userTable = require('./router/user.js')
const urlTable = require('./router/url.js')
const app = express();

app.use(express.json());
app.use(express.urlencoded({extended:false}));


app.use('/users' , userTable );
app.use('/hets/url' , urlTable)

app.listen(process.env.PORT , ()=>{

    console.log("The server is successfully connected on PORT:- " , process.env.PORT);
    
})