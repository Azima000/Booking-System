import { Router } from "express";

import {
    createBooking,
    getMyBookings,
    cancelBooking,
    getBookingById,
    updateBooking
} from "./booking.service.js";

import { auth } from "../common/middleware/auth.js";

import { Success_Response } from "../common/response/scucess.response.js";

const router = Router();

//////////////////////////////////////////////////////////

router.get("/", auth, async (req, res) => {

    let bookingData = await getMyBookings(
        req.user.id
    );

    if (bookingData.message === "no bookings found") {

        return res.status(404).json(
            bookingData
        );
    }

    Success_Response({

        res,
        message: "bookings fetched successfully",
        status: 200,
        data: bookingData

    });

});

//////////////////////////////////////////////////////////
router.post("/", auth, async (req, res) => {

    let addedBooking = await createBooking(

        req.body,
        req.user.id

    );

    if (addedBooking.message === "something went wrong") {

        return res.status(400).json(
            addedBooking
        );

    }

    Success_Response({

        res,
        message: "booking created successfully",
        status: 201,
        data: addedBooking

    });

});

//////////////////////////////////////////////////////////
router.delete("/:id", auth, async (req, res) => {

    let cancelledBooking = await cancelBooking(

        req.params.id,
        req.user.id
    );

    if (
        cancelledBooking.message === "booking not found" ||
        cancelledBooking.message === "you are not authorized"

    ) {

        return res.status(400).json(
            cancelledBooking
        );

    }

    Success_Response({

        res,
        message: cancelledBooking.message,
        status: 200,
        data: cancelledBooking.booking

    });

});
/////////////////////////////////////////////////
router.get("/:id", auth, async (req, res) => {

    let booking = await getBookingById(

        req.params.id,
        req.user.id
    )

    if (
        booking.message === "booking not found" ||
        booking.message === "you are not authorized"
    ) {

        return res.status(404).json(
            booking
        )

    }

    Success_Response({

        res,
        message: "booking fetched successfully",
        status: 200,
        data: booking

    })

})
////////////////////////////////////////////////////
router.put("/:id", auth, async (req, res) => {

    let updatedBooking = await updateBooking(

        req.params.id,
        req.user.id,
        req.body

    )

    if (updatedBooking.message) {

        return res.status(400).json(
            updatedBooking
        )

    }

    Success_Response({

        res,
        message: "booking updated successfully",
        status: 200,
        data: updatedBooking

    })

})
export default router;