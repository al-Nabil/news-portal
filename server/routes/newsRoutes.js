const express = require("express");
const router = express.Router();
const { 
    getNews, getTopNews, getNewsById, 
    createNews, deleteNews, updateNews, getMyNews 
} = require("../controllers/newsController");
const { protect } = require("../middleware/authMiddleware");

router.get("/", getNews);
router.get("/top", getTopNews);
router.get("/my-news", protect, getMyNews);
router.get("/:id", getNewsById);
router.post("/", protect, createNews);
router.put("/:id", protect, updateNews);
router.delete("/:id", protect, deleteNews);

module.exports = router;