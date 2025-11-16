const mongoose = require('mongoose')
const Admin = require('../AdminModel/adminModel')
const jwt = require('jsonwebtoken')

const createToken = (_id)=>{
    return jwt.sign({_id}, process.env.SECRET, {expiresIn: '1d'})
}
const loginAdmin =  async(req, res)=> {
    const {username, password} =  req.body
   try{
        const admin = await Admin.login(username, password)
        const token = createToken(admin._id)
         res.status(200).json({username:admin.username, type:admin.type, token})
     }catch(error){
         res.status(400).json({error:error.message})
     }
 }


const createAdmin =  async(req, res)=> {
    const {username, password, passwordMatch, type, bio, address, tel} = req.body
    try{
       const admin = await Admin.signup(username, password, passwordMatch, type, bio, address, tel)
       const token = createToken(admin._id)
        res.status(200).json({username:admin.username, type:admin.type, token})
    }catch(error){
        res.status(400).json({error:error.message})
    }
}

const getAdmin =  async(req, res)=> {
    const admin_id = req.admin._id
    try{
        const newAdmin = await Admin.findById(admin_id)
        res.status(200).json(newAdmin)
    }catch(error){
        res.status(400).json({ error: error.message })
    }
}


// const deleteAdmin =  async(req, res)=> {
//     const {id} = req.params
//     if(!mongoose.Types.ObjectId.isValid(id)){
//         return res.status(404).json({error: 'admin does not exist'})
//     }
//     const admin = await Admin.findOneAndDelete({_id: id})
//     if(!admin){
//         return res.status(404).json({error: 'admin already deleted'})
//     }

//     res.json({admin, msg: 'admin deleted'})
// }

// const updateUser = async(req, res)=> {
//     const {id} = req.params
//     if(!mongoose.Types.ObjectId.isValid(id)){
//         return res.status(404).json({error: 'admin does not exist'})
//     } 
//     const admin = await Admin.findByIdAndUpdate({_id: id}, {...req.body})
//     if(!admin){
//         res.status(404).json({error: 'admin does not exist'})
//     }
//     res.status(200).json(admin)
// }

module.exports ={
    createAdmin,
    loginAdmin,
    getAdmin
}