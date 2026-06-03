import bcrypt from "bcrypt"
import { env } from "../../../config/env.service.js"
export const generateHash = async (planText) => {

    let encryptedData = await bcrypt.hash(planText,Number(env.salt) )

    return encryptedData
}

export const compareHash = async (planText, cypherText) => {

    let isMatched = await bcrypt.compare(
        planText,
        cypherText
    )

    return isMatched
}
