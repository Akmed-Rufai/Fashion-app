const mongoose = require('mongoose')
const bcrypt = require('bcrypt')
const validator = require('validator')


const adminSchema = new mongoose.Schema({
    username:{
        type: String,
        required: true,
        unique: true
    }, 
    password:{
        type: String,
        required: true
    },
    passwordMatch:{
        type: String,
        required: true
    },
    type:{
        type: String,
        required: true
    },
    bio:{
        type: String,
    },
    address:{
        type: String,
    },
     tel:{
        type: Number,
    }
    
})

// adminSchema.pre('findOneAndDelete', async function(next) {
//   const admin = await this.model.findOne(this.getFilter());
//   if (admin) {
//     await Upload.deleteMany({ admin_id: admin._id });
//   }
//   next();
// });

//static method
adminSchema.statics.signup = async function(username, password, passwordMatch, type, bio, address, tel){
   
    if(!username || !password || !passwordMatch){
        throw Error('All fields must be filled')
    }

    if(!validator.isStrongPassword(password)){
        throw Error('Password is too weak')
    }

    if (password !== passwordMatch) {
    throw Error('Passwords do not match');
    }
   
    const exists = await this.findOne({username})

    if(exists){
        throw Error('admin already exists')
    }

    const salt = await bcrypt.genSalt(10)
    const hash = await bcrypt.hash(password, salt)

    const admin = await this.create({username, password:hash, passwordMatch, type, bio, address, tel})

    return admin


}

//login method

adminSchema.statics.login = async function(username, password){

    if(!username || !password){
        throw Error('All fields must be filled')
    }

    const admin = await this.findOne({username})

    if(!admin){
        throw Error('Username incorrect')
    }

    const match = await bcrypt.compare(password, admin.password)

    if(!match){
        throw Error('Password incorrect')
    }

    return admin

}

module.exports = mongoose.model('Admin', adminSchema)