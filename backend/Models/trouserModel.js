const mongoose = require('mongoose')

const trouserSchema = new mongoose.Schema({
    clothe:{
        type: String,
        default: 'Trouser',
    },
    length:{
        type: String,
        required: true
    },
    waist:{
        type: String,
        required: true
    },
    thigh:{
        type: String,
        required: true
    },
    ankle:{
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

module.exports = mongoose.models.Trouser || mongoose.model('Trouser', trouserSchema);