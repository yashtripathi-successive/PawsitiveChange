import Message from "../models/Message.js"
import Pet from "../models/Pet.js"
import User from "../models/User.js"

export const Query = {

    getUsers : async () => {

        const users = await User.find()
        return users
        
    },

    getUserByid : async (_,{id}) => {

        const user = await User.findById(id)
        return user

    },

    getAllPets: async () => {

        return await Pet.find().populate("postedBy","_id name email")

    },

    getAllDogs: async () => {

        return await Pet.find({category:"dog"}).populate("postedBy","name")

    },

    getAllCats: async () => {

        return await Pet.find({category:"cat"}).populate("postedBy","name")

    },


    getMessages : async (_,{receiverId}) => {
        return await Message.find({receiverId}).sort({timestamp:1})
    },


    getPetByUser : async (_,__,{user}) => {
        console.log("USER IN CONTEXT:", user);

        if(!user) throw new Error("Sorry but the given user is not exists")

        const pets = await Pet.find({postedBy:user.id}).populate("postedBy","name")
        console.log("pets:", pets);
        return pets
    }


}