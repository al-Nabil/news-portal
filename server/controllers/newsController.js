const News = require("../models/News");

// Get all news
const getNews = async (req, res) => {
    const news = await News.find({}).populate("author", "name").sort({ createdAt: -1 });
    res.json(news);
};

// Get top 6 news
const getTopNews = async (req, res) => {
    const news = await News.find({}).limit(6).sort({ createdAt: -1 });
    res.json(news);
};

// Get single news
const getNewsById = async (req, res) => {
    const news = await News.findById(req.params.id).populate("author", "name");
    if (news) res.json(news);
    else res.status(404).json({ message: "News not found" });
};

// Create News
const createNews = async (req, res) => {
    const { title, description, image, category, content } = req.body;
    const news = new News({
        title, description, image, category, content,
        author: req.user._id
    });
    const createdNews = await news.save();
    res.status(201).json(createdNews);
};

// Delete News
const deleteNews = async (req, res) => {
    const news = await News.findById(req.params.id);
    if (news.author.toString() !== req.user._id.toString()) {
        return res.status(401).json({ message: "User not authorized" });
    }
    await news.deleteOne();
    res.json({ message: "News removed" });
};

const getMyNews = async (req, res) => {
  try {
    const news = await News.find({ author: req.user._id }).sort({ createdAt: -1 });
    res.json(news);
  } catch (error) {
    res.status(500).json({ message: "Server Error" });
  }
};

const updateNews = async (req, res) => {
  const { title, description, image, category, content } = req.body;

  try {
    const news = await News.findById(req.params.id);

    if (news) {
      // Check if the news belongs to the user
      if (news.author.toString() !== req.user._id.toString()) {
        return res.status(401).json({ message: "User not authorized" });
      }

      news.title = title || news.title;
      news.description = description || news.description;
      news.image = image || news.image;
      news.category = category || news.category;
      news.content = content || news.content;

      const updatedNews = await news.save();
      res.json(updatedNews);
    } else {
      res.status(404).json({ message: "News not found" });
    }
  } catch (error) {
    res.status(500).json({ message: "Server Error" });
  }
};

module.exports = { getNews, getTopNews, getNewsById, createNews, deleteNews, updateNews, getMyNews };