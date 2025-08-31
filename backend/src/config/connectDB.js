import mongoose from "mongoose"

async function connectDB(){
    try{

        await mongoose.connect("mongodb://127.0.0.1:27017/successivedb")
        console.log("Databse connected successfully")

    }catch(err){

        console.log('Database connection failed')

    }
}


export default connectDB
