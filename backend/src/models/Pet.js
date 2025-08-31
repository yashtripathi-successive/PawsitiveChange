import mongoose from "mongoose";

const petSchema = new mongoose.Schema({
    name : {
        type:String,
        required:true
    },
    category : {
        type:String,
        enum:["dog","cat","other"],
        default:"dog"
    },
    breed : {
        type:String,
        required:true
    },
    postedBy : {
        type:mongoose.Schema.Types.ObjectId,
        ref:'pawsitiveChangeUser'
    },
    location:{
        type:String,
        required:true

    },
    illness:{
        type:String,
        required:true

    },
    vacination:{
        type:String,
        required:true

    },
    price:{
        type:Number,
        required:true

    },
    photos:{
        type:[String],
        default:[]
    }

})

export default mongoose.model('pawsitiveChangePet',petSchema)