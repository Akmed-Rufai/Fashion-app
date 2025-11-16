const mongoose = require('mongoose')
const Shirt = require('../Models/shirtModel')

const getShirt =  async(req, res)=> {
    const user_id = req.user._id
    try{
        const user = await Shirt.find({user_id}).sort({createdAt: -1})
        res.status(200).json(user)
    }catch(error){
        res.status(400).json({error:error.message})
    }
}
const getShirtOne =  async(req, res)=> {
    const {id} = req.params
    if(!mongoose.Types.ObjectId.isValid(id)){
        return res.status(404).json({error: 'user does not exist'})
    }
        const user = await Shirt.findById(id)
        if(!user){
            return res.status(404).json({error: 'user not found'})
        }
        res.status(200).json(user)
    }

const createShirt = async (req, res) => {
  const user_id = req.user._id;
  const { clothe, measurements } = req.body;

  // Safely extract measurement fields
  const { hand, neck, should, body } = measurements || {};

  let emptyFields = [];

  if (!hand) emptyFields.push('hand');
  if (!neck) emptyFields.push('neck');
  if (!should) emptyFields.push('should');
  if (!body) emptyFields.push('body');

  if (emptyFields.length > 0) {
    return res.status(400).json({ 
      error: 'All fields must be filled', 
      emptyFields 
    });
  }

  try {
    const userShirt = await Shirt.create({
      clothe,
      hand,
      neck,
      should,
      body,
      user_id
    });

    res.status(200).json(userShirt);
  } catch (error) {
    console.error("CREATE SHIRT ERROR:", error);
    res.status(400).json({ error: error.message });
  }
};


const deleteShirt =  async(req, res)=> {
    const {id} = req.params
    if(!mongoose.Types.ObjectId.isValid(id)){
        return res.status(404).json({error: 'user does not exist'})
    }
    const user = await Shirt.findOneAndDelete({_id: id})
    if(!user){
        return res.status(404).json({error: 'user already deleted'})
    }
        res.json({msg: 'user deleted'})
}

const updateShirt = async(req, res)=> {
    const {id} = req.params
    if(!mongoose.Types.ObjectId.isValid(id)){
        return res.status(404).json({error: 'user does not exist'})
    } 
    const user = await Shirt.findByIdAndUpdate({_id: id}, {...req.body})
    res.status(200).json(user)
    if(!user){
      res.status(404).json({error: 'user does not exist'})
    }
}

module.exports = {
    getShirt,
    getShirtOne,
    createShirt,
    deleteShirt,
    updateShirt 
}