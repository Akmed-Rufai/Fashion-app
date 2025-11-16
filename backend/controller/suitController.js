const mongoose = require('mongoose')
const Suit = require('../Models/suitModel')

const getSuit =  async(req, res)=> {
    try{
        const user = await Suit.find().sort({createdAt: -1})
        res.json(user)
    }catch(err){
        res.json({msg:err})
    }
}
const getSuitOne =  async(req, res)=> {
    const {id} = req.params
    if(!mongoose.Types.ObjectId.isValid(id)){
        return res.status(404).json({error: 'user does not exist'})
    }
        const user = await Suit.findById(id)
        if(!user){
            res.status(404).json({error: 'user not found'})
        }
 }

const createSuit =  async(req, res)=> {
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
        const userSuit = await Suit.create({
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
        res.status(200).json(userSuit)
    }catch(error){
        console.error("CREATE suit ERROR:", error)
        res.status(400).json({ error: error.message });
    }
}

const deleteSuit =  async(req, res)=> {
    const {id} = req.params
    if(!mongoose.Types.ObjectId.isValid(id)){
        return res.status(404).json({error: 'user does not exist'})
    }
      
    const user = await Suit.findOneAndDelete({_id: id})
    if(!user){
        res.status(404).json({error: 'user already deleted'})
    }
}

const updateSuit = async(req, res)=> {
    const {id} = req.params
    if(!mongoose.Types.ObjectId.isValid(id)){
        return res.status(404).json({error: 'user does not exist'})
    } 
    const user = await Suit.findByIdAndUpdate({_id: id}, {...req.body})
    if(!user){
        res.status(404).json({error: 'user does not exist'})
    }
    res.status(200).json(user)
}

module.exports = {
    getSuit,
    getSuitOne,
    createSuit,
    deleteSuit,
    updateSuit  
}