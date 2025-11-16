const express = require('express');
const catComment  = require('../Models/catalogReview')


const getComments =  async(req, res)=> {
    try{
        const reviews = await catComment.find();
        res.json(reviews);
    }catch(err){
        res.json({msg:err})
    }
}


const postComments =  async(req, res)=> {
    const {text, user, likes} = req.body
    try{
        const reviews = await catComment.create({user, text, likes});
        res.json(reviews);
    }catch(err){
        res.json({msg:err})
    }
}

module.exports = {getComments, postComments}