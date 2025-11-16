const mongoose = require('mongoose')


const commentSchema = {
    text: String,
    likes: {
        type: Number,
        default: 0 
    },
    timestamp: { type: Date, default: Date.now }, 
}


  const Comment = mongoose.model('Comment', commentSchema);
  
  module.exports = Comment;