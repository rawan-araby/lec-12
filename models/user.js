const mongoose = require("mongoose")
const validator = require('validator')
const bcryptjs = require('bcryptjs')
const userSchema = new mongoose.Schema ({
     username : {
        type : String,
        require : true,
        trim : true
    },
    password :{
        type : String ,
        required : true ,
        trim : true ,
        minLength : 8 ,
        validate(value){
            let password = new RegExp("^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[!@#\$%\^&\*])");
            if(!password.test(value)){
                throw new Error("Password must include.......")

            }
        }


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
userSchema.pre("save" , async function () {
    const user = this 
    console.log(user)
    if(user.isModified('password'))
    user.password = await bcryptjs.hash (user.password ,8)
})

userSchema.statics.findByCredentials = async(username , password)=>{
     
    const user = await User.findOne({ username: username})
   
    if(!user){
        throw new Error("unable to login")
    }
    const isMatch = await bcryptjs.compare(password, user.password)
    
     
    if(!isMatch){
        throw new Error("unable to login")
    }
    
    return user
}


const  User = mongoose.model('user' , userSchema)

module.exports = User