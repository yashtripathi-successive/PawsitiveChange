import User from '../models/User.js'
import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import Pet from '../models/Pet.js'
import Message from '../models/Message.js'
import nodemailer from "nodemailer"
import { PubSub } from 'graphql-subscriptions'

const otpStore = {}

export const pubsub = new PubSub()

export const Mutation = {

    signUp: async (_,{name,email,password}) => {

        if(!name || !email || !password) throw new Error("All feilds are required")
        
        const userFound = await User.findOne({email})

        if(userFound) throw new Error("User already exists")

        const hashedPassword = await bcrypt.hash(password,10)
        
        const user = await User.create({name,email,password:hashedPassword})

        const token = jwt.sign({id:user._id,name:user.name,email:user.email,password:user.password},process.env.SECRET_KEY)

        return {
            name:user.name,
            email:user.email,
            password:user.password,
            token
        }

    },
    signIn: async (_,{email,password}) => {

        if(!email || !password) throw new Error("All feilds are mandatory")
        
        const userFound = await User.findOne({email})

        if(!userFound) throw new Error("User does not exists")

        const isValidPassword = await bcrypt.compare(password,userFound.password)

        if(!isValidPassword) throw new Error("Password is wrong")

        const token = jwt.sign({id:userFound._id,name:userFound.name,email:userFound.email,password:userFound.password},process.env.SECRET_KEY)

        return {
            name:userFound.name,
            email:userFound.email,
            password:userFound.password,
            token
        }

    },
    
    addPet: async (_,{name,category,breed,location,illness,vacination,price,photos},{user}) => {

        if(!user) throw new Error("Sorry But You are Not Authenticated")

        if(!name || !category || !breed || !location || !illness || !vacination || !price || !photos) throw new Error("All feilds are required")
        
        const pet = await Pet.create({name,category,breed,postedBy:user.id,location,illness,vacination,price,photos})

        return await pet.populate("postedBy","name")
    },

    

    deletePetByUser : async (_,{id},{user}) => {

        if(!user) throw new Error("Sorry But You are mot authorized")

        const pet = await Pet.findById(id)

        if(!pet) throw new Error ("pet not exists")
        
        const deletedPet = await Pet.findOneAndDelete({_id:id,postedBy:user.id})

        console.log("deleted pet is: ",deletedPet)

        const availablePets = await Pet.find({postedBy:user.id}).populate("postedBy","name")

        return availablePets


    },


    forgotPassword : async (_,{email,newPassword}) => {

        const userFound = await User.findOne({email})

        if(!userFound) throw new Error("user not exist")
        
        const hashedPassword = await bcrypt.hash(newPassword,10)
    
        const updatedUser = await User.findOneAndUpdate({email},{password:hashedPassword},{new:true})

        return updatedUser


    },

    sendMailForOTP : (_,{email}) => {

        
        const otp = Math.floor(Math.random()*5000)+1001
        console.log(otp)
        
        const transporter = nodemailer.createTransport({
            host:'sandbox.smtp.mailtrap.io',
            auth:{
                user:process.env.NODEMAILER_USER,
                pass:process.env.NODEMAILER_PASS
            }
        })

        otpStore[email] = otp
        transporter.sendMail({
            from:"no-reply@pawsitivechange.com",
            to:email,
            subject:'Pawsitive Change - Login OTP',
            text:`Your OTP is : ${otpStore[email]}`
        },(error,info)=>{
            if (error) {
                console.error("Error:", error);
            } else {
                console.log("Email sent successfully.",otp);
            }
        })
        return {
          success: true,
          message: "OTP sent successfully!",
        };
    },

    verifyOTP : async (_,{email,otp}) => {

        let token 
        if(!email || !otp) throw new Error("All feilds are required")

        if(!otpStore[email]) throw new Error("otp not found")

        const userExist = await User.findOne({email})
        if(!userExist) throw new Error("User not exists")

        if(otpStore[email].toString()===otp.toString()){

            delete otpStore[email]
            token = jwt.sign({id:userExist._id,name:userExist.name,email:userExist.email,password:userExist.password},process.env.SECRET_KEY,{expiresIn:"1h"})
            
        }else{

            throw new Error("Sorry, OTP is wrong")
        }

        return {
            success:true,
            token,
            message:"otp verification done"
        }

    },

    sendMessage : async (_,{senderId,receiverId,petId,message}) => {

        const newMessage = await Message.create({senderId,receiverId,petId,message})

        pubsub.publish("MESSAGE_SENT",{messageSent:newMessage})

        return newMessage

    },

    //updatePet(_id:ID!,name:String!,category:String!,breed:string!,location:String!,illness:String!,vacination:String!,price:String!):Pet!
    updatePet: async ( _, { _id, name, category, breed, location, illness, vacination, price },{ user }) => {
        
        if (!user) throw new Error("Sorry but you are not authenticated");

        const updatedPet = await Pet.findOneAndUpdate({ _id, postedBy: user.id }, 
        {name,category,breed,location,illness,vacination,price},{ new: true, runValidators: true } 
        ).populate("postedBy", "name");

        if (!updatedPet) throw new Error("Pet not found or you are not authorized to update");

        return updatedPet;
    }

}