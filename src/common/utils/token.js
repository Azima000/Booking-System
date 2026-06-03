import jwt from "jsonwebtoken"
import { env } from "../../../config/env.service.js"

export const generateToken = async(data) => {

    let token = await jwt.sign(data, env.jwt)

    return token
}