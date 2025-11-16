const mongoose = require('mongoose')

const uploadShema = new mongoose.Schema({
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
    }]
})

 

module.exports = mongoose.model('Upload', uploadShema)
