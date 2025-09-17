const mongoose = require('mongoose')

const UserSchema = new mongoose.Schema({
googleId: {
    type: String,
    unique: true,
},
email:{
    type: String,
    required: true,
    unique: true,
    lowercase: true
},
name: {
    type: String,
    required: true
},
avatar: {
    type: String,
    default: ''
},
role: {
type: String,
enum: ['user','admin'],
default: 'user'
},
stast: {
    questionAsked: {
        type: Number,
        default: 0
    },
    // quizzTaken: {
    //     type: Number,  // later update
    //     default: 0
    // },
    bookmarks: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Vulnerability'
    }]
}
},
{
    timestamps: true,
})


// instance method to get public user data
UserSchema.methods.getPublicProfile = function(){
    return{
        id: this.id,
        name: this.name,
        email: this.email,
        avatar: this.avatar,
        role: this.role,
        preferences: this.preferences,
        stats: this.stats,
        createdAt: this.createdAt
    };
};

module.exports = mongoose.model('User', UserSchema)