const mongoose = require('mongoose')

const shirtSchema = new mongoose.Schema({
    clothe:{
        type: String,
        default: 'Shirt',
    },
    hand:{
        type: String,
        required: true
    },
    neck:{
        type: String,
        required: true
    },
    should:{
        type: String,
        required: true
    },
    body:{
        type: String,
        required: true
    }, 
    user_id:{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: false
    },
    admin_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Admin'
  }
})


module.exports = mongoose.models.Shirt || mongoose.model('Shirt', shirtSchema);