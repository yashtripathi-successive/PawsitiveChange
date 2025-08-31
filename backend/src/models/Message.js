import mongoose, { mongo } from "mongoose";

const messageSchema = new mongoose.Schema({
    senderId:{
        type:mongoose.Schema.Types.ObjectId,
        required:true,
        ref:'pawsitiveChangeUser'
    },
    receiverId:{
        type:mongoose.Schema.Types.ObjectId,
        required:true,
        ref:'pawsitiveChangeUser'
    },
    petId:{
        type:mongoose.Schema.Types.ObjectId,
        required:true,
        ref:'pawsitiveChangePet'
    },
    message:{
        type:String,
        required:true
    }

})


export default mongoose.model('Pawsitivechangemessages',messageSchema)