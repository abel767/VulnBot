const express = require('express')
const cors = require('cors')
const helmet = require('helmet')
const rateLimit = require('express-rate-limit')
const mongoose = require('mongoose')
require('dotenv').config()

const app = require('./src/app')

const PORT = process.env.PORT || 5000;

// connection to mongoDB
mongoose.connect(process.env.MONGODB_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
})
.then(()=> console.log('Connected to MONGODB'))
.catch(err=> console.error('MongoDB connection error', err))


//server start
app.listen(PORT,()=>{
    console.log(`server is runninn on ${PORT}`);
    console.log(`environment: ${process.env.NODE_ENV}`)
})

