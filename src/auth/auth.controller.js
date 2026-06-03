import { Router } from "express";
import {  login, signup, } from "./auth.service.js";
import { Success_Response } from "../common/response/scucess.response.js";

const router = Router()

//////////////////////////////////
router.post("/signup", async (req, res) => {

    let AddUser = await signup(req.body)

    if (AddUser.message === "User already exist") {
        return res.status(401).json(AddUser)
    }

    Success_Response({
        res,
        message: "User created successfully",
        status: 201,
        data: AddUser
    })

})
////////////////////////////////////////////////////////////////////
router.post("/login", async (req, res) => {

    let login_user = await login(req.body)

    if (
        login_user.message === "user not found" ||
        login_user.message === "invalid password"
    ) {

        return res.status(400).json(login_user)

    }

    Success_Response({
        res,
        message: login_user.message,
        status: 200,
        data: {
            token: login_user.token
        }
    })

})
/////////////////////////////////////////////

export default router