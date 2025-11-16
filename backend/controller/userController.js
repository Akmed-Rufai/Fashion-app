const mongoose = require('mongoose')
const User = require('../Models/userModel')
const jwt = require('jsonwebtoken')

const createToken = (_id)=>{
    return jwt.sign({_id}, process.env.SECRET, {expiresIn: '1d'})
}
const loginUser =  async(req, res)=> {
    const {username, password} =  req.body
   try{
        const user = await User.login(username, password)
        const token = createToken(user._id)
         res.status(200).json({username, token})
     }catch(error){
         res.status(400).json({error:error.message})
     }
 }


const createUser =  async(req, res)=> {
    const {username, password} = req.body
    try{
       const user = await User.signup(username, password)
       const token = createToken(user._id)
        res.status(200).json({username, token})
    }catch(error){
        res.status(400).json({error:error.message})
    }
}

// const updateUser = async(req, res)=> {
//     const {id} = req.params
//     if(!mongoose.Types.ObjectId.isValid(id)){
//         return res.status(404).json({error: 'user does not exist'})
//     } 
//     const user = await User.findByIdAndUpdate({_id: id}, {...req.body})
//     if(!user){
//         res.status(404).json({error: 'user does not exist'})
//     }
//     res.status(200).json(user)
// }

module.exports ={
    createUser,
    loginUser
}