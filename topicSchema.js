const mongoose = require("mongoose");
 
const topicSchema = new mongoose.Schema({
  topicName: {
    type: String,
    required: true,
  },
 
  subject: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Subjects",
    required: true,
  },
 
  questionsByDifficulty: {
    basic: {
      type: [
        {
          qName: {
            type: String,
            required: true,
          },
          options: {
            type: [String],
            validate: [(arr) => arr.length === 4, "Exactly 4 options required"],
            required: true,
          },
          correctAnswer: {
            type: String,
            required: true,
          },
        },
      ],
      validate: [
        (arr) => arr.length === 10,
        "Exactly 10 basic questions required",
      ],
    },
    intermediate: {
      type: [
        {
          qName: {
            type: String,
            required: true,
          },
          options: {
            type: [String],
            validate: [(arr) => arr.length === 4, "Exactly 4 options required"],
            required: true,
          },
          correctAnswer: {
            type: String,
            required: true,
          },
        },
      ],
      validate: [
        (arr) => arr.length === 10,
        "Exactly 10 intermediate questions required",
      ],
    },
    advanced: {
      type: [
        {
          qName: {
            type: String,
 
            required: true,
          },
          options: {
            type: [String],
            validate: [(arr) => arr.length === 4, "Exactly 4 options required"],
            required: true,
          },
          correctAnswer: {
            type: String,
            required: true,
          },
        },
      ],
      validate: [
        (arr) => arr.length === 10,
        "Exactly 10 advanced questions required",
      ],
    },
  },
});
 
module.exports = mongoose.model("Topics", topicSchema);
 