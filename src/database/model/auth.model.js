import mongoose from "mongoose";


const authschema = new mongoose.Schema({

    fullName: {
        type: String,
        require: true,

    },
    email: {
        type: String,
        require: true,
        unique: true
    },
    password: {
        type: String,
        require: true,
        min: 8,
        max: 20
    }
}
    , {
        timestamps: true,
        strict: true
    })

const authmodel = mongoose.model('User', authschema)

export default authmodel