const mongoose = require('mongoose')
const Catalog = require('../AdminModel/catalogUp')
const  models = {
  Shirt: require('../Models/shirtModel'),
  Skirt: require('../Models/skirtModel'),
  Native: require('../Models/nativeModel'),
  Suit: require('../Models/suitModel'),
  Trouser: require('../Models/trouserModel'),
}

const getImages =  async(req, res)=> {
    try{
        const newImage = await Catalog.find()
        .populate('fashionModelId')
        .populate('admin_id', '_id username')
        res.status(200).json(newImage)
    }catch(error){ 
        res.status(400).json({ error: error.message }) 
    }
}
const getImagesUSer =  async(req, res)=> {
    const {id} = req.params 
    try{
        if(!mongoose.Types.ObjectId.isValid(id)){
            return res.status(404).json({error: 'image does not exist'})
        }
        const newImage = await Catalog.findById(id) 
         .populate('comment.postedByUser', '_id username')
         .populate('comment.postedByAdmin', '_id username')
         .populate('admin_id', '_id username')
         .populate('fashionModelId')
        if(!newImage){
            return res.status(404).json({error: 'image not found'})
        }
        res.status(200).json(newImage)
    }catch(error){ 
        res.status(400).json({ error: error.message }) 
    }
}

const getImagesID =  async(req, res)=> {
    const admin_id = req.admin._id
try{
    const newImageId = await Catalog.find({admin_id})
    res.status(200).json(newImageId)
}catch(error){
    res.status(400).json({ error: error.message })
}
}  

const createImages =  async(req, res)=> {
      console.log("REQ BODY:", req.body);
    const admin_id = req.admin._id 
    const { image, priceRange, desc, quantity, measurements, clothe } = req.body

    try{
        const FashionModel = models[clothe]
            if (!FashionModel) {
            return res.status(400).json({ error: `Invalid clothing type: ${clothe}` })
            }
            const parsedPrice = Number(priceRange);

            if (isNaN(parsedPrice)) {
            return res.status(400).json({ error: 'Invalid priceRange value' });
            }
        const fashionDoc = await FashionModel.create({
            clothe,
        ...measurements,
        admin_id: admin_id
        })
        const newImage = await Catalog.create({image, priceRange:parsedPrice, type:req.admin.type, desc,
             quantity, admin_id: admin_id, fashionModelType: clothe,
             fashionModelId: fashionDoc._id })
        res.status(201).json({msg: 'Images Catalog Successful', newImage})
    }catch(error){
        console.error("CREATE IMAGE ERROR:", error);
        res.status(400).json({ error: error.message })
    }
}

const updateImage = async (req, res) => {
  const { id } = req.params;

  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(404).json({ error: 'Invalid image ID' });
  }

  const { image, desc, priceRange, measurements } = req.body;

  try {
    // 1️⃣ Update catalog fields
    const updated = await Catalog.findByIdAndUpdate(
      id,
      { image, desc, priceRange },
      { new: true } // return the updated doc
    );

    if (!updated) {
      return res.status(404).json({ error: 'Image not found' });
    }

    // 2️⃣ Update measurements in the associated fashion model
    const FashionModel = models[updated.fashionModelType];
    if (FashionModel && measurements) {
      await FashionModel.findByIdAndUpdate(
        updated.fashionModelId,
        { ...measurements },
        { new: true }
      );
    }

    res.status(200).json(updated);
  } catch (error) {
    console.error(error);
    res.status(400).json({ error: error.message });
  }
};



const createComments = async (req, res) =>{
    const {id} = req.params

    let postedBy;

    if (req.user) {
        postedBy = req.user._id;
    } else if (req.admin) {
        postedBy = req.admin._id;
    }

    const comment ={
        comment: req.body.comment,
        postedByUser: req.user ? postedBy : undefined, 
        postedByAdmin: req.admin ? postedBy : undefined
    }

    try{
        const updatedImage = await Catalog.findByIdAndUpdate(
            id,
            { $push: { comment: comment } },
            { new: true }
        ).populate('comment.postedByUser', '_id username')
         .populate('comment.postedByAdmin', '_id username')
         .populate('admin_id', '_id username')

        if (!updatedImage) {
            return res.status(404).json({ error: 'Image not found' });
        }

        res.json(updatedImage);
    }catch(error){
        console.log({error: error});
    }
   
}


const deleteImage =  async(req, res)=> {
    const {id} = req.params
    if(!mongoose.Types.ObjectId.isValid(id)){
        return res.status(404).json({error: 'image does not exist'})
    }
    const user = await Catalog.findOneAndDelete({_id: id})
    if(!user){
        return res.status(404).json({error: 'image already deleted'})
    }

    res.json({user, msg: 'user deleted'})
}

module.exports = {
                    getImages, createImages,
                    deleteImage, getImagesID, 
                    getImagesUSer,
                    updateImage,
                    createComments
                }