const mongoose = require("mongoose")
const userSchema = new mongoose.Schema({
    username:{
        type:String,
        unique:[true,"User name already exists"],
        required:[true,"User name is required"]
    },
    email:{
        type: String,
        unique:[true,"Email already exists"],
        required:[true,"email is required"]
    },
    password:{
        type:String,
        required:[true,"Password is required"],
        select:false
    },
    bio:String,
    profileImage:{
        type:String,
        default: "https://ik.imagekit.io/y9c7eddnq/default-avatar-profile-icon-vector-social-media-user-image-182145777.webp"
    },
    
})
const userModel = mongoose.model("user",userSchema)
module.exports=userModel