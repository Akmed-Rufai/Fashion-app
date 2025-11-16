const mongoose = require('mongoose')


const nativeSchema = new mongoose.Schema({
    clothe:{
        type: String,
        default: 'Native',
    },
    shirtlength:{
        type: String,
        required: true
    },
    shoulder:{
        type: String,
        required: true
    },
    body:{
        type: String,
        required: true
    },
    hand:{
        type: String,
        required: true 
    },
    trouserlength:{
        type: String,
        required: true
    },
    ankle:{
        type: String,
        required: true
    },
    thigh:{
        type: String,
        required: true
    },
    waist:{
        type: String,
        required: true
    },
    neck:{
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

module.exports = mongoose.models.Native || mongoose.model('Native', nativeSchema);