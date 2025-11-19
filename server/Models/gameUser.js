const mongoose=require("mongoose")
const gameUser=new mongoose.Schema({
    nameUser:{
    type:String,
    required:true
    },
    active:{
        type:Boolean
    },
    wins: {
        type: Number,
        default: 0,
        min: 0
    }
},
{
    timestamps:true    
})

module.exports=mongoose.model('gameUser',gameUser)
