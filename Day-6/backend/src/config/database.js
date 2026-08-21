const mongoose = require('mongoose')



function connectToDB(){
    mongoose.connect(process.env.MONGO_URI).then(()=>{
        console.log("data base connected")
    })
}
module.exports= connectToDB