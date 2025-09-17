const User = require('../models/user')

//get user profile
exports.getprofile = async (req,res)=>{
    try{
        const user = await User.findById(req.user.id)
        .populate('stats.bookmarks')
        .select('-googleId')

        if(!user){
            return res.status(404).json({
                success: false,
                message: 'user not found'
            })
        }

        res.json({
            success: true,
            user: user.getPublicProfile()
        })
    }catch(error){
        console.error('Error fetching user profile', error)
        res.status(500).json({
            success: false,
            message: 'Server Error'
        })
    }
}

//update user profile
exports.updateProfile = async(req,res)=>{
    try{
        const {name, preferences} = req.body

        const user = await User.findById(req.user.id)

        if(!user){
            return res.status(404).json({
                success: false,
                message: 'User not found'
            })
        }

        // update fields if provided
        if(name) user.name = name;
        if(preferences){
            user.preferences = {...user.preferences, ...preferences}
        }

        await user.save()

        res.json({
            success: true,
            message: 'Profile updated successfully',
            user: user.getPublicProfile()
        })
    }catch(error){
        console.error('Error updating profile:', error)
        res.status(500).json({
            success: false,
            message: 'Server error'
        })
    }
}


// get user statistics
exports.getUserStatus = async (req,res)=>{
    try{
        const user = await User.findById(req.user.id)
        .populate('stats.bookmark')
        .select('statss');

        if(!user){
            return res.status(400).json({
                success: false,
                message: "User not found"
            })
        }

        res.json({
            success: true,
            stats: user.stats
        })
    }catch(error){
        console.error('Error fetching user stats', error)
        res.status(500).json({
            success: false,
            message: 'Server Error'
        })
    }
}


