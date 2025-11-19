const express=require("express")
const router=express.Router()
const User=require("../Controlers/gameUser")
const verifyJWT = require("../config/verifyJWT")


router.post("/",User.createUser)

router.get("/all",User.getAllUser)
router.get("/me",verifyJWT, User.getMe)
router.put("/" ,verifyJWT,User.updateWin)

module.exports=router
