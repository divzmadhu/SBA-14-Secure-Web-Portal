// Import Schema and model from Mongoose
import { Schema, model } from "mongoose";

// Define the structure of a Bookmark document
const bookmarkSchema = new Schema({
    title: {
        type: String,
        required: true,
        trim: true,
    },
    url: {
        type: String,
        required: true,
        trim: true,
    },
    createdAt: {
        type: Date,
        default: Date.now,
    },
    user: {
        type: Schema.Types.ObjectId,
        ref: "User",
        required: true,
    },
});

// Create a Bookmark model
const Bookmark = model("Bookmark", bookmarkSchema);

// Export the model
export default Bookmark;