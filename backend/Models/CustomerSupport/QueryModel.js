const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const querySchema = new Schema({
    name: {
        type: String,
        required: true,
    },
    Category: {
        type: String,
        required: true,
    },
    Contact: {
        type: String,
        required: true,
        match: [/^\d{10}$/, "Invalid contact number"],
    },
    Description: {
        type: String,
        required: true,
    },
    Status: {
        type: String,
        required: true,
        enum: ['Pending', 'Completed'],
        default: "Pending", 
    },
    attachments: {
        type: String, 
        required: false,
    },
    Reply: {
     type: String,
     required: true,
     default: "Add a reply",
    },
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User", 
        required: true,
    },

 });
 
 module.exports = mongoose.model("QueryModel", querySchema);
 