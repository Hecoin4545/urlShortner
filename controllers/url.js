const db = require('../db/db.js')
const {usersTable , urlTable} = require('../db/user.model')
const shortId = require('shortid')
const jwt = require('jsonwebtoken')
const {eq, and} = require('drizzle-orm')


async function handleShortUrlMaker(req,res){
    const userFinalData = req.userData;
    const { originalAddress } = req.body;

    if(!originalAddress){
        return res.status(404).json({"msg":"Please enter all the details"})
    }

    if(!userFinalData){
        return res.status(404).json({"msg":"Something went wrong while authentication. Please Try Again :)"})
    }
    const shortIdGeneration = shortId.generate();
    const [result] = await db.insert(urlTable).values({
        userId:userFinalData.id,
        originalAddress,
        shortUrl:shortIdGeneration
    }).returning({
        shortUrl:urlTable.shortUrl
    })

    return res.status(200).json({"msg":"The shortId has been successfully connected" , "shortId":result.shortUrl})
}



async function handleAllUrls(req,res){
    const codes = req.userData;
    
    const result = await db.select().from(urlTable).where((table)=>eq(codes.id , table.userId))
    
    return res.status(200).json({result})
}


async function handleOriginalUrl(req,res){
    const shortUrl = req.params.id;
    if(!shortUrl){
        return res.status(404).json({"msg":"please provide the correct url"})
    }
    
    const [result] = await db.select({
        originalAddress:urlTable.originalAddress
    }).from(urlTable).where(eq(urlTable.shortUrl , shortUrl))

    if(!result){
        return res.status(404).json({"msg":"Something went wrong"})
    }
    
    return res.redirect(result.originalAddress)
}

async function handleDeleteUrl(req,res){
    const id = req.params.id;
    await db.delete(urlTable).where(and(eq(urlTable.id , id) , eq(urlTable.userId , req.userData.id)));
    return res.status(200).json({"msg":"Successfully Deleted The Url"})
}



module.exports = {
    handleShortUrlMaker,
    handleOriginalUrl,
    handleAllUrls,
    handleDeleteUrl
}