import { ForbiddenExaception, notfoundExaception } from "../common/response/response.error.js"
import bookingModel from "../database/model/booking.model.js"
/////////////////////////////////////////////////////////
export const createBooking = async (data, userId) => {

    let { title, bookingDate } = data

    let addedBooking = await bookingModel.insertOne({ title, bookingDate, userId })

    if (!addedBooking) {

        return {
            message: "something went wrong"
        }
    }

    return addedBooking
}

/////////////////////////////////////////////////////////
export const getMyBookings = async (userId) => {

    let bookings = await bookingModel.find({ userId })

    if (bookings.length === 0) {

        notfoundExaception({ message: "booking not found" })
    }
    return bookings
}

/////////////////////////////////////////////////////////
export const getBookingById = async (id, userId) => {

    let booking = await bookingModel.findById(id)

    if (!booking) {

        return {
            message: "booking not found"
        }

    }

    if (booking.userId.toString() !== userId.toString()) {

        ForbiddenExaception({

            message: "you are not authorized"
        })
    }
    return booking
}
/////////////////////////////////////////////////////////
export const cancelBooking = async (id, userId) => {
    let booking = await bookingModel.findById(id)

    if (!booking) {

        return {message: "booking not found" }

    }
    if (booking.userId.toString() !== userId) {

        return {message: "you are not authorized" }

    }
    booking.status = "cancelled"

    await booking.save()

    return {message: "booking cancelled",  booking }


}
///////////////////////////////////////////////////////
export const updateBooking = async (id, userId, data) => {

    let booking = await bookingModel.findById(id)
    if (!booking) {
        return {message: "booking not found" }
 }

    if (

        booking.userId.toString() !==
        userId.toString()

    ) {

        return { message: "you are not authorized"}

    }

    if (

        booking.status === "cancelled"

    ) {

        return { message: "cannot update cancelled booking"}

    }

    let updatedBooking = await bookingModel.findByIdAndUpdate(id,data
        ,
         {
            new: true
        }

    )

    return updatedBooking

}
