import express from "express";
import { databaseconection } from "./database/connection.js";

import authrouter from "./auth/auth.controller.js";
import bookingrouter from "./booking/booking.controller.js";

import { env } from "../config/env.service.js";

import { global_handling_error } from "./common/response/response.error.js";

export const bootstrap = async () => {

    const app = express();

    await databaseconection();

    app.use(express.json());

    app.use("/users", authrouter);

    app.use("/bookings", bookingrouter);

    app.use("/:dummy", (req, res) => {

    res.status(404).json({

        message: "url not found"

    });

});

    app.use(global_handling_error);

    app.listen(env.port, () => {

        console.log(
            `server running on port ${env.port}`
        );

    });

}