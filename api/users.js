import express from "express";
const router = express.Router();
export default router;

import { createUsers, getUserByUsername} from "#db/queries/users";
import jwt from "jsonwebtoken"
import createToken from "#utils/jwt"
const secret = process.env.SECRET

router.route("/register").post(async (req, res) => {
 try {
    if (!req.body.username || !req.body.password) {
        res.status(400).send(400)
    } else {
        const destructuredUserInfo = { username : req.body.username, password : req.body.password}
        const user = await createUsers(destructuredUserInfo)
        const token = jwt.sign({id:user.id}, secret)
        res.status(201).send(token)
    }
 } catch(err) {
    console.log(err)
 }
});


router.route("/login").post(async (req, res)=> {
     if (!req.body.username || !req.body.password) { 
        return res.status(400).send(400)
     } 
        const destructuredUserInfo = { username : req.body.username, password : req.body.password}

        const verifiedUser = await getUserByUsername(destructuredUserInfo) 
        const token = jwt.sign({id:verifiedUser.id}, secret) 
        
        return res.status(200).send(token)
 });