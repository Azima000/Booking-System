import mongoose from "mongoose";

const bookingSchema = new mongoose.Schema({

   userId:{
      type:mongoose.Schema.Types.ObjectId,
      ref:"User",
     require: true
   },

   title:{
      type:String,
     require: true
   },

   bookingDate:{
      type:Date,
      require:true
   },

   status:{
      type:String,
      enum:["pending","confirmed","cancelled"],
      default:"pending"
   }

},{
   timestamps:true
})

const bookingModel = mongoose.model(
   "Booking",
   bookingSchema
)

export default bookingModel