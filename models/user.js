const mongoose = require("mongoose")
const validator = require('validator')
const user = mongoose.model('user' , {
    username : {
        type : String,
        require : true,
        trim : true
    },
    age : {
        type : Number,
        default : 18 ,
        validate(val){
            if(val <= 0){
                throw new Error("age must be positive number")
            }
        }
    },
    city :{
        type : String ,
        require : true,
        trim : true ,
    }
})

module.exports = user