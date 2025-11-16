require('dotenv').config()
const express = require('express')
const mongoose = require('mongoose')
const userRoute = require('./routes/user')
const shirtRoute = require('./routes/shirt')
const skirtRoute = require('./routes/skirt')
const trouserRoute = require('./routes/trouser')
const suitRoute = require('./routes/suit')
const nativeRoute = require('./routes/native')
const adminRoute = require('./routes/admin')
const ImageRoute = require('./routes/upload')
const ImageRoutesCat = require('./routes/catalog')
const likeRoute = require('./routes/likes')
const CatlikeRoute = require('./routes/catLikes')
const cors = require('cors')


const app = express()
app.use(express.json({ limit: "10mb" }));
app.use(cors())


app.get('/', (req, res)=>{
    res.json({message: 'hello from server'})
})

app.use('/api/user', userRoute)
app.use('/api/shirt', shirtRoute)
app.use('/api/skirt', skirtRoute)
app.use('/api/admin', adminRoute)
app.use('/api/upload', ImageRoute)
app.use('/api/catupload', ImageRoutesCat)
app.use('/api/likes', likeRoute)
app.use('/api/catlikes', CatlikeRoute)
app.use('/api/catunlikes', CatlikeRoute)
app.use('/api/unlikes', likeRoute)
app.use('/api/trouser', trouserRoute)
app.use('/api/suit', suitRoute)
app.use('/api/native', nativeRoute)


mongoose.connect(process.env.DATABASE_URL)
.then(()=> console.log('connected to db'))
.catch(err => console.error('DB connection error:', err));;

app.listen(process.env.PORT, ()=>{
    console.log('you re listening on port', process.env.PORT);
})

 