const mongoose = require('mongoose')


const catCommentSchema = {
    text: String,
    likes: {
        type: Number,
        default: 0 
    },
    timestamp: { type: Date, default: Date.now }, 
}


  const catComment = mongoose.model('Catalog', catCommentSchema);
  
  module.exports = catComment;