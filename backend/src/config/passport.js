const passport = require('passport')
const GoogleStrategy = require('passport-google-oauth20').Strategy
const User = require('../models/user')


passport.use(new GoogleStrategy({
    clientID: process.env.GOOGLE_CLIENT_ID,
    clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    callbackURL: '/api/auth/google/callback'
},
async (accessToken, refreshToken, profile, done)=>{
    try{
        let user = await User.findOne({googleId: profile.id})

        if(user){
            return done(null, user);
        }

        //check if the user exists with same email
        user = await User.findOne({email: profile.emails[0].value})

        if(user){
            //linking google account to existing user
            user.googleId = profile.id,
            user.avatar = profile.photos[0]?.value || user.avatar;
            await user.save()
            return done(null, user)
        }

        //create new user
        user = await User.create({
            googleId: profile.id,
            name: profile.displayName,
            email: profile.emails[0].value,
            avatar: profile.photos[0]?.value || ''
        })
        return done(null, user)
    }catch(error){
        return done(error, null)
    }
}
))

//serialize user for session
passport.serializeUser((user, done)=>{
    done(null, user.id);
})

// Deserialization user from session
passport.deserializeUser(async(id, done)=>{
    try{
        const user = await User.findById(id);   
    
    }catch(error){
        done(error,null)
    }
})


