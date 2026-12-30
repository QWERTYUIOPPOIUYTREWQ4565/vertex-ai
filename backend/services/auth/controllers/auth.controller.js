import { app } from "../config/firebase.js"
import { getAuth } from "firebase-admin/auth"
import User from "../models/user.model.js"
import crypto from "crypto"
import redis from "../../../shared/redis/redis.js"
export const login = async (req,res) => {
    try {
        const {token} = req.body
        const decoded =await  getAuth(app).verifyIdToken(token) // yeh frontend se aane wale token ko verify kar dega
        
        let user = await User.findOne({  // find whether this user exists in the database or not
            firebaseUid: decoded.uid
        })

        if(!user){          //if the user does not exist we have to create one.
            user = await User.create({
                firebaseUid:decoded.uid,  // decoded is basically derived from the console 
                name:decoded.name,
                email:decoded.email,
                avatar:decoded.picture
            })
        }
        //now as the user is logged in we have to make sure he stays logged in until his session ends - session management (redis)
        //and we have to keep session in cookies
        const sessionId = crypto.randomUUID() // to generate a unique session ID.

        await redis.set(`session-${sessionId}`,JSON.stringify({   //we set data to redis 
            name: user.name,
            userId:user._id,
            email:user.email,
            avatar:user.avatar
        }),"EX",7*24*60*60) 

        res.cookie("session",sessionId,{  // cookie
            httpOnly:true,
            secure:false,
            samesite:"strict"
        })





        return res.json({decoded})
    } catch (error){
        return res.status(500).json({message:`login error ${error}`})
    }
}