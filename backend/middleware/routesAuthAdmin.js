const jwt = require ('jsonwebtoken')
const Admin = require ('../AdminModel/adminModel')

const routesAuthAdmin = async (req, res, next)=>{

    const{ authorization } = req.headers

    if(!authorization){
        return res.status(401).json({error: 'Auth token required'})
    }

    const token = authorization.split(' ')[1]
 
    try{
       const { _id } = jwt.verify(token, process.env.SECRET)

       req.admin = await Admin.findOne({ _id }).select("_id username type");
       next()
    }
    catch(error){
        console.log(error);
        res.status(401).json({error: 'request not authorized'})
    }

}

module.exports = routesAuthAdmin