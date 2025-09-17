const authMiddleware = (req,res,next)=>{
    if(req.isAuthenticated()){
        return next();
    }

    res.status(400).json({
        success: false,
        message: 'Access denied. Please login to continue'
    })
}

module.exports = authMiddleware