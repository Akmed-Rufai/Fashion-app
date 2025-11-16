const mongoose = require('mongoose')
const Skirt = require('../Models/skirtModel')


const getSkirt =  async(req, res)=> {
    const user_id = req.user._id
    try{
        const user = await Skirt.find({user_id}).sort({createdAt: -1})
        res.status(200).json(user)
    }catch(error){
        res.status(400).json({error:error.message})
    }
}
const getSkirtOne =  async(req, res)=> {
    const {id} = req.params
    if(!mongoose.Types.ObjectId.isValid(id)){
        return res.status(404).json({error: 'user does not exist'})
    }
        const user = await Skirt.findById(id)
        if(!user){
            return res.status(404).json({error: 'user not found'})
        }
        res.status(200).json(user)
 }

const createSkirt =  async(req, res)=> {
    const user_id = req.user._id
    const { clothe, measurements} = req.body

    const { length, waist, style } = measurements || {}
    let emptyFields = []

    if (!length) emptyFields.push('length');
    if (!waist) emptyFields.push('waist');
    if (!style) emptyFields.push('style');

    if (emptyFields.length > 0) {
        return res.status(400).json({ 
        error: 'All fields must be filled', 
        emptyFields 
        });
    }
    try{
        const userSkirt = await Skirt.create({clothe, length, waist, style, user_id})
        res.status(200).json(userSkirt)
    }catch(error){
        console.error('error' + error)
        res.status(400).json({error: error.message})
    }
}

const deleteSkirt =  async(req, res)=> {
    const {id} = req.params
    if(!mongoose.Types.ObjectId.isValid(id)){
        return res.status(404).json({error: 'user does not exist'})
    }
      
    const user = await Skirt.findOneAndDelete({_id: id})
    if(!user){
        return res.status(404).json({error: 'user already deleted'})
    }
    res.json({msg: 'user deleted'})
}

const updateSkirt = async(req, res)=> {
    const {id} = req.params
    if(!mongoose.Types.ObjectId.isValid(id)){
        return res.status(404).json({error: 'user does not exist'})
    } 
    const user = await Skirt.findByIdAndUpdate({_id: id}, {...req.body})
    res.status(200).json(user)
    if(!user){
        return res.status(404).json({error: 'user does not exist'})
    }
}

module.exports = {
    getSkirt,
    getSkirtOne,
    createSkirt,
    deleteSkirt,
    updateSkirt  
}