const postModel = require("../models/post.model")
const ImageKit = require("@imagekit/nodejs")
const { toFile } = require("@imagekit/nodejs")
const jwt = require("jsonwebtoken")
const likeModel = require("../models/like.model")

const imageKit = new ImageKit({
    privateKey: process.env.IMAGEKIT_PRIVATE_KEY,
    publicKey: process.env.IMAGEKIT_PUBLIC_KEY,
    urlEndpoint: process.env.IMAGEKIT_URL_ENDPOINT
})

async function createPostController(req, res) {
    try {
        console.log(req.body, req.file)

        const token = req.cookies.token
        if (!token) {
            return res.status(401).json({
                message: "Token not provided, unauthorized access"
            })
        }

        const decoded = jwt.verify(token, process.env.JWT_SECRET)

        if (!req.file) {
            return res.status(400).json({
                message: "No image file provided"
            })
        }

        const file = await imageKit.files.upload({
            file: await toFile(req.file.buffer, req.file.originalname),
            fileName: req.file.originalname,
            folder:"insta-clone-posts"

        })

        if (!file || !file.url) {
            return res.status(500).json({
                message: "Image upload failed, no URL returned"
            })
        }

        const post = await postModel.create({
            caption: req.body.caption,
            imgUrl: file.url,
            user: decoded.id 
        })

        return res.status(201).json({
            message: "Post Created Successfully",
            post
        })
    } catch (error) {
        console.error("Upload error:", error)
        return res.status(500).json({
            message: "Failed to create post",
            error: error.message
        })
    }
}

async function getPostController(req,res) {
    // const token = req.cookies.token
    // let decoded;
    // if(!token){
    //         return res.status(401).json({
    //             message:"UnAuthorized Access"
    //         })
    //     }
    // try{
    //     decoded = jwt.verify(token,process.env.JWT_SECRET)

    // }catch (err){ res.status(400).json({
    //     message:"token invalid"
    // })}
    const userId = req.user.id
    const posts = await postModel.find({
        user:userId
    })
    res.status(200).json({
        message:"Posts fetched successfully.",
        posts
    })
}
async function getPostDetailsController(req,res) {
        // const token = req.cookies.token
        // if(!token){
        //     return res.status(401).json({
        //         message:"UnAuthorized Access"
        //     })
        // }
        // let decoded 
        // try{
        //     decoded =  jwt.verify(token,process.env.JWT_SECRET)
        // }catch(err){
        //     return res.status(401).json({
        //         message:"Invalid Token"
        //     })
        // }
        const userId =req.user.id
        const postId = req.params.postId
        
        const post = await postModel.findById(postId)

        if(!post){
            return res.status(404).json({
                message:"post not found"
            })
        }
        const isValidUser = post.user.toString() === userId

        if(!isValidUser){
         return res.status(403).json({
            message: "Forbidden Content."
         })

        }
        return res.status(200).json({
            message: "Post fetched successfully",
            post
        })
    
}
async function likePostController(req,res){
    const username = req.user.username
    const  postId = req.params.postId

    const post  = await postModel.findById(postId)

    if(!post){
        return res.status(404).json({
            message:"Post not found."
        })
    }
    const like  = await likeModel.create({
        post:postId,
        user:username
    })
    res.status(200).json({
        message:"Post liked Successfully"
    })
}
async function unLikePostController(req,res){
    const postId = req.params.postId
    const username = req.user.username
    const isLiked = await likeModel.findOne({
        post:postId,
        user:username
    })
    if(!isLiked){
        return res.status(400).json({
            message:"Post didn't like "
        })
    }
    await likeModel.findOneAndDelete({_id: isLiked._id})
    return res.status(200).json({
        message:"post un liked successfully."
    })
}

    
async function getFeedController(req,res){
    const user = req.user
    const feedPosts = await postModel
        .find()
        .sort({ createdAt: -1 })
        .populate("user")
        .lean()
    const posts = await Promise.all(feedPosts.map(async (post) => {
        const isLiked = await likeModel.findOne({
            user:user.username,
            post:post._id
        })
        post.isLiked = Boolean(isLiked)
        return post
    }))

    res.status(200).json({
        message:'posts fetched seccessfully.',
        posts
    })
}


module.exports = {
    createPostController,
    getPostController,
    getPostDetailsController,
    likePostController,
    getFeedController,
    unLikePostController
}



































// const postModel = require("../models/post.model");
// const ImageKit = require("@imagekit/nodejs"); // Standard package name

// Note: ImageKit usually requires publicKey and urlEndpoint as well
// const imageKit = new ImageKit({
    // publicKey: process.env.IMAGEKIT_PUBLIC_KEY, 
    // privateKey: process.env.IMAGEKIT_PRIVATE_KEY,
    // urlEndpoint: process.env.IMAGEKIT_URL_ENDPOINT 
// });

// async function createPostController(req, res) {
//     try {
//         console.log(req.body, req.file);

//         // Guard clause in case the file isn't sent properly
//         if (!req.file) {
//             return res.status(400).send({ error: "No image provided" });
//         }

//         // Correct variable case and method call
//         const file = await imageKit.upload({
//             file: req.file.buffer, // Pass the multer buffer directly
//             fileName: "Test"
//         });

//         res.status(200).send(file);
        
//     } catch (error) {
//         console.error("Upload Error:", error);
//         res.status(500).send({ error: "Failed to upload image" });
//     }
// }

// module.exports = {
//     createPostController
// };