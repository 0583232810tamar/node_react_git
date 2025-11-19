const User=require("../Models/gameUser")
const jwt = require('jsonwebtoken')

const getAllUser=async(req,res)=>{
    const all=await User.find()
    res.json({all})
}


const getMe = async (req, res) => {
const userId = req.user.newUser._id
console.log(userId);

const me = await User.findById(userId);
    me? res.json(me)
:console.log('no user');
    

}

const createUser = async (req, res) => {
    try {
        const { nameUser } = req.body;
        if (!nameUser) {
            return res.status(400).send("firstName is required");
        }

        const newUser = await User.create({ nameUser });
        const accessToken = jwt.sign({ newUser }, process.env.TOKEN_PASSWORD); // Make sure to create a plain object

        console.log("Access Token:", accessToken);
        return res.status(201).json({ accessToken });
    } catch (error) {
        console.error("Error creating user:", error);
        return res.status(500).send("Internal Server Error");
    }
};

const updateWin = async (req,res)=>{
    const userId = req.user.newUser._id

    const me = await User.findById(userId) //.sort(). just 10
    me.wins = me.wins+1
    await me.save()
    res.send("WOW")
}

module.exports={getAllUser,createUser,getMe,updateWin}