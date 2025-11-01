require('dotenv/config')
const jwt = require('jsonwebtoken')



async function handleAuthenticatedUser(req,res,next){
    try {
        const token = req.headers['authorization']
        if(!token){
            next();
        }
        if(!token.startsWith("Bearer")){
            next();
        }

        const decode = token.split(' ')[1];
        const finalDecode = jwt.verify(decode , process.env.JWT);
        req.userData = finalDecode;
        next();
    } catch (e) {
        next()
    }

}

module.exports = {
    handleAuthenticatedUser
}