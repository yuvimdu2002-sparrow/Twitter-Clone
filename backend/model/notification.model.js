import mongoose from "mongoose";

const NotificationScheme = mongoose.Schema({
    from: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },
    to: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },
    type: {
        type: String,
        required: true,
        enum: ["follow", "Likes"]
    },
    read: {
        type: Boolean,
        default: false,
    },
},
    {
        timestamps: true
    })

const Notification = mongoose.model("Notification", NotificationScheme)

export default Notification