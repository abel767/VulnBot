const express = require('express')
const passport = require('passport')
const router = express.Router()

router.get('/google',
    passport.authenticate('google', {scope: ['profile', 'email']})
)

router.get('/google/callback',
    passport.authenticate('google',{failureRedirect: '/login'}),
    (req,res)=>{
        //successful authentication, redirect ot frontend
        res.redirect(process.env.CLIENT_URL || 'http://loccalhost:3000/dashboard')
    }
)

router.get('/current', (req,res)=>{
 if(req.isAuthenticated()){
    res.json({
        success: true,
        user: req.user.getPublicProfile()
    })
 }else{
    res.status(401).json({
        success: false,
        message: 'not authenticated'
    })
 }
}
)

//logout user
router.post('/logout', (req,res)=>{
    req.logout((err)=>{
        if(err){
            return res.status(500).json({
                success: false,
                message: 'Error logging out '
            })
        }
        res.json({
            success: true,
            message: 'Logged out successfully'
        })
    })
})


module.exports = router;