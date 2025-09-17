const express = require('express')
const cors = require('cors')
const helmet = require('helmet')
const rateLimit = require('express-rate-limit')
const passport = require('passport')
const session = require('express-session')
const MongoStore = require('connect-mongo')

// import routes 
const authRoutes = require('../src/routes/auth')
const userRoutes =require('../src/routes/userRoutes')

//importing middleware
const errorHandler = require('./middleware/errorHandler')

const app = express()

//security middleware
app.use(helmet())
app.use(cors({
    origin:process.env.CLIENT_URL || 'http://localhost:3000',
    credentials: true
}))

//rate limiting
const limiter = rateLimit({
    windowMS: 15* 60 * 1000, //15 minutes
    max: 100
})
app.use('/api/', limiter);

// body parser middleware
app.use(express.json({limit: '10mb'}))
app.use(express.urlencoded({extended: true}));

//session configuration for google Oauth
app.use(session({
    secret: process.env.SESSION_SECRET || 'your-session-secret',
    resave: false,
    saveUninitialized: false,
    store: MongoStore.create({
        mongoUrl: process.env.MONGODB_URI
    }),
    cookie:{
        secure: process.env.NODE_ENV === 'production',
        maxAge: 24 * 60 * 60 * 1000
    }
}))

// passport middleware
app.use(passport.initialize())
app.use(passport.session())

// import passport configuration
require('./config/passport')

//routes
app.use('/api/auth', authRoutes)
app.use('/api/user', userRoutes)


// Health check route
app.get('/api/health', (req,res)=>{
    res.status(200).json({
        status: 'OK',
        timetamp: new Date().toISOString(),
        service: 'VulnBOt API'
    })
})



app.use(errorHandler)

module.exports = app;
