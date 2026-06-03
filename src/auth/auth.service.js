import { conflictExaception, UnAuthorizedExaception } from "../common/response/response.error.js"
import { generateHash, compareHash } from "../common/utils/generateHash.js"
import { generateToken } from "../common/utils/token.js"
import AuthModel from "../database/model/auth.model.js"
////////////////////////////////////////////////
export const signup = async (data) => {

   let { fullName, email, password } = data

   let existUser = await AuthModel.findOne({ email })

   if (existUser) {

      conflictExaception({

         message: "User already exist"

      })

   }

   let hashPassword = await generateHash(password)

   let addUser = await AuthModel.insertOne({
      fullName,
      email,
      password: hashPassword
   })

   return addUser
}
////////////////////////////////////////////////
export const login = async (data) => {

   let { email, password } = data

   let userData = await AuthModel.findOne({ email })

   if (!userData) {
      return { message: "user not found" }
   }

   const isMatchedPassword = await compareHash(
      password,
      userData.password
   )

   if (!isMatchedPassword) {
      UnAuthorizedExaception({
         message: "invalid password"

      })
   }

   let token = await generateToken({
      id: userData._id
   })

   return {
      message: "Login Success",
      token
   }
}