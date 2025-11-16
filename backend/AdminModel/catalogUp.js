const mongoose = require('mongoose')

const catalogSchema = new mongoose.Schema({
    image: {
        type: String,
        required: true
    },
    desc: {
        type: String,
    },
    priceRange: {
        type: Number,
        required: true
    },
    admin_id:{
            type: mongoose.Types.ObjectId,
            ref: 'Admin'
    },
    quantity: {
        type: Number,
        default: 1, 
    },
    comment: [{
        comment: String,
        postedByUser: {
            type: mongoose.Types.ObjectId,
            ref: 'User'
        }  ,    
        postedByAdmin: {
            type: mongoose.Types.ObjectId,
            ref: 'Admin'
        }      
        
    }],
    likes: [{
            type: mongoose.Types.ObjectId,
            ref: 'User' 
    }],
    fashionModelType: {
      type: String,
      enum: ['Shirt', 'Skirt', 'Native', 'Suit', 'Trouser'],
      required: true,
    },
    fashionModelId: {
      type: mongoose.Schema.Types.ObjectId,
      refPath: 'fashionModelType',
      required: true,
    }  
},
{ timestamps: true }
)
 

module.exports = mongoose.model('Catalog', catalogSchema)
