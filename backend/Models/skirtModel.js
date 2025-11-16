const mongoose = require('mongoose')

const skirtSchema = new mongoose.Schema({
    clothe:{
        type: String,
        default: 'Skirt',
    },
    length:{
        type: String,
        required: true
    },
    waist:{
        type: String,
        required: true
    },
    style:{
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

module.exports = mongoose.models.Skirt || mongoose.model('Skirt', skirtSchema);