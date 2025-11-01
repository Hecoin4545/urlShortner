const db = require('../db/db.js')
const {usersTable , urlTable} = require('../db/user.model')
const {randomBytes , createHmac} = require('node:crypto')
const jwt = require('jsonwebtoken')
const {eq} = require('drizzle-orm')

async function handleUserSignup(req,res){
    const {name , email , age , password} = req.body;
    
    if(!email || !password){
        return res.status(404).json({"msg":"Please Enter All The Credentials"})
    }

    const [result] = await db.select({
        email: usersTable.email
    }).from(usersTable).where((table)=> eq(table.email , email))

    console.log(result);
    

    if(result){
        return res.status(404).json({"msg":"Sorry Something Went Wrong. This User Already Exists"})
    }

    const salt = randomBytes(256).toString('hex')
    const hashedPassword = createHmac('sha256' , salt).update(password).digest('hex');

    const [insertingUser] = await db.insert(usersTable).values({
        name ,email , age , password:hashedPassword , salt
    }).returning({
        id:usersTable.id
    })

    if(!insertingUser){
        return res.status(404).json({"msg":"Sorry Something went wrong while registering a user"})
    }

    return res.status(200).json({"msg":"Everything Went Well Thanks For Registering..." , id:insertingUser.id})
}

async function handleUserSignin(req,res){
    const {email , password} = req.body;
    if(!email || !password){
        return res.status(404).json({"msg":"Please Enter ALl The Details Correctly "})
    }

    const [result] = await db.select({
        id: usersTable.id,
        email : usersTable.email,
        name:usersTable.name,
        password:usersTable.password,
        salt:usersTable.salt
    }).from(usersTable).where((table) => eq(table.email , email))

    if(!result){
        return res.status(404).json({"msg":"Email Didnot Exists so try to signup on the application"})
    }
    
    const existingsalt = result.salt;
    const existingPassword = result.password;

    const newhashedPassword = createHmac('sha256' , existingsalt).update(password).digest('hex');

    if(existingPassword != newhashedPassword){
        return res.status(404).json({"msg":"Invalid Credential. Please Try Again"})
    }
    const payload = {
        id: result.id,
        email: result.email ,
        name : result.name
    }
    const token = jwt.sign(payload , process.env.JWT)
    return res.status(200).json({"msg":"Login Successfully" , "token":token})
}

async function handleGetParticularUser(req,res){
    const token = req.headers['authorization']
    if(!token){
        return res.status(404).json({"Msg":"You are not logged in. Please try again"})
    }
    if(!token.startsWith("Bearer")){
        return res.status(404).json({"msg":"Invalid Bearer"})
    }
    const decode = token.split(' ')[1];

    const finalDecode = jwt.verify(decode , process.env.JWT);
    return res.status(404).json({"data":finalDecode})
}

module.exports = {
    handleUserSignin , handleUserSignup , handleGetParticularUser
}