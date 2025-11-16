const mongoose = require('mongoose')
const Native = require('../Models/nativeModel')


const getNative =  async(req, res)=> {
    try{
        const user = await Native.find().sort({createdAt: -1})
        res.json(user)
    }catch(err){
        res.json({msg:err})
    }
}
const getNativeOne =  async(req, res)=> {
    const {id} = req.params
    if(!mongoose.Types.ObjectId.isValid(id)){
        return res.status(404).json({error: 'user does not exist'})
    }
        const user = await Native.findById(id)
        if(!user){
            res.status(404).json({error: 'user not found'})
        }
 }

const createNative =  async(req, res)=> {
    const user_id = req.user._id;
    const {clothe, measurements } = req.body;

    const {length, waist, ankle, thigh, body, shoulder, trouserlength, shirtlength, hand} = measurements || {};
    let emptyFields = []

    if (!hand) emptyFields.push('hand');
    if (!ankle) emptyFields.push('ankle');
    if (!shoulder) emptyFields.push('shoulder');
    if (!thigh) emptyFields.push('thigh');
    if (!waist) emptyFields.push('waist');
    if (!body) emptyFields.push('body');
    if (!trouserlength) emptyFields.push('trouserlength');
    if (!shirtlength) emptyFields.push('shirtlength');

    if (emptyFields.length > 0) {
        return res.status(400).json({ 
        error: 'All fields must be filled', 
        emptyFields 
        });
    }
   
    try{
        const userNative = await Native.create({
            clothe,
            hand,
            length,
            waist,
            ankle, 
            thigh,
            shoulder,
            shirtlength,
            trouserlength,
            user_id
        })
        res.status(200).json(userNative)
    }catch(error){
         console.error("CREATE native ERROR:", error)
        res.status(400).json({ error: error.message });
    }
}

const deleteNative =  async(req, res)=> {
    const {id} = req.params
    if(!mongoose.Types.ObjectId.isValid(id)){
        return res.status(404).json({error: 'user does not exist'})
    }
      
    const user = await Native.findOneAndDelete({_id: id})
    if(!user){
        res.status(404).json({error: 'user already deleted'})
    }
}

const updateNative = async(req, res)=> {
    const {id} = req.params
    if(!mongoose.Types.ObjectId.isValid(id)){
        return res.status(404).json({error: 'user does not exist'})
    } 
    const user = await Native.findByIdAndUpdate({_id: id}, {...req.body})
    if(!user){
        res.status(404).json({error: 'user does not exist'})
    }
    res.status(200).json(user)
}

module.exports = {
    getNative,
    getNativeOne,
    createNative,
    deleteNative,
    updateNative  
}