
import jwt from "jsonwebtoken";
import { env } from "../../../config/env.service.js";

export const auth = (req, res, next) => {

    let { authorization } = req.headers

    let decoded = jwt.verify(authorization, env.jwt)
    req.user=decoded
next()
}