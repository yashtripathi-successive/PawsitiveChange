import bcrypt from "bcryptjs"
import connectDB from "../config/connectDB.js"
import Pet from "../models/Pet.js"
import User from "../models/User.js"


(async function insertPets(){

    connectDB()
    await User.deleteMany()
    await Pet.deleteMany()

    const password = "1234"

    const hashedPassword = await bcrypt.hash(password,10)

    const user = await User.create({
        name:"Yash Tripathi",
        email:"yashtripathi@gmail.com",
        password:hashedPassword
    })

    await User.insertOne(user)

    const pets = [
        {
        name: "Mike",
        category: "dog",
        breed: "Labrador",
        location: "Delhi",
        illness: "None",
        vacination: "Yes",
        price: 1000,
        photos: [
          "https://res.cloudinary.com/dqfe8dfox/image/upload/v1756108358/vertical-shot-lovely-chocolate-labrador-puppy-white-wall_ox78oh.jpg"
        ],
        postedBy: user._id,
      },
      {
        name: "hoola",
        category: "dog",
        breed: "German Shephard",
        location: "Delhi",
        illness: "None",
        vacination: "Yes",
        price: 2000,
        photos: [
          "https://res.cloudinary.com/dqfe8dfox/image/upload/v1756108337/michael-g-mdPw9yI2gUw-unsplash_uqpwip.jpg"
        ],
        postedBy: user._id,
      },
      {
        name: "liccy",
        category: "dog",
        breed: "Labrador",
        location: "Delhi",
        illness: "None",
        vacination: "Yes",
        price: 3000,
        photos: [
          "https://res.cloudinary.com/dqfe8dfox/image/upload/v1756108313/closeup-shot-cute-sitting-golden-retriever-puppy-isolated-white-surface_xyovgy.jpg"
        ],
        postedBy: user._id,
      },
      {
        name: "kooki",
        category: "other",
        breed: "Parrot",
        location: "Delhi",
        illness: "None",
        vacination: "Yes",
        price: 4000,
        photos: [
          "https://res.cloudinary.com/dqfe8dfox/image/upload/v1756108283/pexels-frans-van-heerden-201846-1463295_ktsslh.jpg"
        ],
        postedBy: user._id,
      },
      {
        name: "googi",
        category: "cat",
        breed: "persian",
        location: "Delhi",
        illness: "None",
        vacination: "Yes",
        price: 5000,
        photos: [
          "https://res.cloudinary.com/dqfe8dfox/image/upload/v1756108262/adorable-cat-lifestyle_ytfzwx.jpg"
        ],
        postedBy: user._id,
      },
    ]
    
    await Pet.insertMany(pets)

})()

