const mongoose = require('mongoose')
const bcrypt = require('bcrypt')
const validator = require('validator')

const userSchema = new mongoose.Schema({
    username:{
        type: String,
        required: true,
        unique: true
    }, 
    password:{
        type: String,
        required: true
    }
})

//static method
userSchema.statics.signup = async function(username, password){
   
    if(!username || !password){
        throw Error('All fields must be filled')
    }

    if(!validator.isStrongPassword(password)){
        throw Error('Password is too weak')
    }
   
    const exists = await this.findOne({username})

    if(exists){
        throw Error('user already exists')
    }

    const salt = await bcrypt.genSalt(10)
    const hash = await bcrypt.hash(password, salt)

    const user = await this.create({username, password:hash})

    return user


}

//login method

userSchema.statics.login = async function(username, password){

    if(!username || !password){
        throw Error('All fields must be filled')
    }

    const user = await this.findOne({username})

    if(!user){
        throw Error('Username incorrect')
    }

    const match = await bcrypt.compare(password, user.password)

    if(!match){
        throw Error('Password incorrect')
    }

    return user

}

module.exports = mongoose.model('User', userSchema)

