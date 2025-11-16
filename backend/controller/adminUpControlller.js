const mongoose = require('mongoose')
const Upload = require('../AdminModel/adminUp')

const getImages =  async(req, res)=> {
    try{
        const newImage = await Upload.find()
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
        const newImage = await Upload.findById(id) 
         .populate('comment.postedByUser', '_id username')
         .populate('comment.postedByAdmin', '_id username')
         .populate('admin_id', '_id username type')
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
    const newImageId = await Upload.find({admin_id})
     .populate('admin_id', 'username type')
    res.status(200).json(newImageId)
}catch(error){
    res.status(400).json({ error: error.message })
}
}  

const createImages =  async(req, res)=> {
    if (!req.admin) {
        return res.status(401).json({ error: "Admin not authenticated" });
    }
    const admin_id = req.admin._id 
    const { image, priceRange, desc, quantity } = req.body
    try{
        const newImage = await Upload.create({image, priceRange, desc, quantity,
             type: req.admin.type, admin_id })
        await newImage.save()
        res.status(201).json({msg: 'Images Upload Successful', newImage})
    }catch(error){
        res.status(400).json({ error: error.message })
    }
}

const updateImage = async (req, res) => {
  const { id } = req.params;

  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(404).json({ error: 'Invalid image ID' });
  }

  const { image, desc, priceRange } = req.body;

  try {
    const updated = await Upload.findByIdAndUpdate(
      id,
      { image, desc, priceRange },
      { new: true } // return the updated doc
    );

    if (!updated) {
      return res.status(404).json({ error: 'Image not found' });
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
        const updatedImage = await Upload.findByIdAndUpdate(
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
    const user = await Upload.findOneAndDelete({_id: id})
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