const mongoose = require('mongoose')
const Trouser = require('../Models/trouserModel')

const getTrouser =  async(req, res)=> {
    const user_id = req.user._id
    try{
        const user = await Trouser.find({user_id}).sort({createdAt: -1})
        res.status(200).json(user)
    }catch(error){
        console.error('there was an error', error);
        res.status(400).json({error:error.message})
    }
}
const getTrouserOne =  async(req, res)=> {
    const {id} = req.params
    if(!mongoose.Types.ObjectId.isValid(id)){
        return res.status(404).json({error: 'user does not exist'})
    }
    const user = await Trouser.findById(id)
    if(!user){
        return res.status(404).json({error: 'user not found'})
    }
     res.status(200).json(user)
 }

const createTrouser =  async(req, res)=> {
    const user_id = req.user._id;
    const { clothe, measurements } = req.body;

    const {length, waist, thigh, ankle} = measurements || {};
    
    let emptyFields = []

    
    if (!length) emptyFields.push('length');
    if (!waist) emptyFields.push('waist');
    if (!thigh) emptyFields.push('thigh');
    if (!ankle) emptyFields.push('ankle');

    if (emptyFields.length > 0) {
        return res.status(400).json({ 
        error: 'All fields must be filled', 
        emptyFields 
        });
    }
    try{
        const user = await Trouser.create({
            clothe,
            length,
            waist,
            thigh,
            ankle, 
            user_id
        })
        res.status(200).json(user)
    }catch(error){
        console.error("CREATE Trouser ERROR:", error)
        res.status(400).json({ error: error.message });
    }
}

const deleteTrouser =  async(req, res)=> {
    const {id} = req.params
    if(!mongoose.Types.ObjectId.isValid(id)){
        return res.status(404).json({error: 'user does not exist'})
    }
      
    const user = await Trouser.findOneAndDelete({_id: id})
    if(!user){
        return res.status(404).json({error: 'user already deleted'})
    }
     res.json({msg: 'user deleted'})
}

const updateTrouser = async(req, res)=> {
    const {id} = req.params
    if(!mongoose.Types.ObjectId.isValid(id)){
        return res.status(404).json({error: 'user does not exist'})
    } 
    const user = await Trouser.findByIdAndUpdate({_id: id}, {...req.body})
    if(!user){
        res.status(404).json({error: 'user does not exist'})
    }
    res.status(200).json(user)
}

module.exports = {
    getTrouser,
    getTrouserOne,
    createTrouser,
    deleteTrouser,
    updateTrouser  
}