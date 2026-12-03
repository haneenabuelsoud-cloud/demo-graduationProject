import Owner from "../models/owner.js";
import jwt from "jsonwebtoken";

export default async (req,res,next) => {
    console.log("Headres: ",req.headers)
    console.log("Authorization: ", req.headers.authorization)
    try{
        const authHeader= req.headers.authorization
        console.log(authHeader)
        if (!authHeader) {
            return next(new Error("Unauthorized user"))
        }

        const accessToken= authHeader.split(' ')[1]
        if (!accessToken) {
            return next(new Error("Unauthorized user"))
        }

        let payload
        try{
            payload= jwt.verify(accessToken, process.env.JWT_SECRET_KEY)
            // console.log("Payload ",payload)
            // console.log("Payload Keys: ", Object.keys(payload))
            // console.log("Owner ID ", payload.ownerId)
        } catch(error) {
            // console.log("Jwt error ",error.name)
            return next(new Error("Invalid access token"))
        }

        const owner= await Owner.findById(payload.id)
        if (!owner) {
            return next(new Error("user not found"))
        }
        req.owner= owner
        next()
    } catch(error) {
        next(error)
    }
}