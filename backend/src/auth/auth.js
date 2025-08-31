import jwt from "jsonwebtoken"

export function auth({req,headers}){
    const header = headers?.authorization || req?.headers?.authorization
    if(!header) return null
    const token = header.split(" ")[1]
    if(!token) return null
    const data = jwt.verify(token,process.env.SECRET_KEY)
    return data
}