/**
 * SavedArticle Model
 * Stores bookmarked/saved news articles for users
 */

const mongoose = require('mongoose');

const savedArticleSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'User ID is required'],
    },
    title: {
      type: String,
      required: [true, 'Article title is required'],
    },
    description: {
      type: String,
    },
    url: {
      type: String,
      required: [true, 'Article URL is required'],
    },
    urlToImage: {
      type: String,
    },
    source: {
      type: String,
    },
    author: {
      type: String,
    },
    publishedAt: {
      type: Date,
    },
    content: {
      type: String,
    },
    category: {
      type: String,
      default: 'general',
    },
    language: {
      type: String,
      enum: ['en', 'hi', 'gu'],
      default: 'en',
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('SavedArticle', savedArticleSchema);
