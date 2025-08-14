const express = require('express')
const mongoose = require('mongoose')
const dotenv = require('dotenv')
const logger = require('morgan')
const cors = require('cors')

const trackRoutes = require('./routes/trackRoutes') // adjust

dotenv.config()
const app = express()




mongoose.connect(process.env.MONGODB_URI)
mongoose.connection.on('connected', ()=>{
    console.log('connected to mongoDB')
})

app.use(cors({origin: 'http://localhost:5173'}))
app.use(express.json())
app.use(logger('dev'))
app.use('/tracks', trackRoutes) // adjust the route

app.listen(3000, () => {
    console.log('App is listening!')
})

