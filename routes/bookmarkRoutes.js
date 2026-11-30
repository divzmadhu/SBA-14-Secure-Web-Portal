// 1. Import Express to create bookmark routes
import express from "express";

// 2. Import the Bookmark model to interact with MongoDB
import Bookmark from "../models/Bookmark.js";

// 3. Import JWT middleware to protect bookmark routes
import authMiddleware from "../middleware/authMiddleware.js";

// 4. Create an Express router
const router = express.Router();

// 5. Create a new bookmark for the logged-in user
router.post("/", authMiddleware, async (req, res) => {
    try {
        // 5.1 Get the bookmark details from the request body
        const { title, url } = req.body;

        // 5.2 Create a bookmark and associate it with the logged-in user
        const newBookmark = await Bookmark.create({
            title,
            url,
            user: req.user._id,
        });

        // 5.3 Return the newly created bookmark
        res.status(201).json({
            message: "Bookmark created successfully!",
            bookmark: newBookmark,
        });

    } catch (error) {
        res.status(400).json({
            message: "Error creating bookmark.",
            error: error.message,
        });
    }
});

// 6. Export the router for use in index.js
export default router;