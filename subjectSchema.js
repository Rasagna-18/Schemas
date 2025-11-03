const mongoose = require("mongoose");
 
const subjectSchema = new mongoose.Schema({
  subjectName: {
    type: String,
    required: true,
    trim: true,
    minlength: 2,
    maxlength: 100
  },
  description: {
    type: String,
    required: true,
    trim: true,
    minlength: 5,
    maxlength: 500
  },
  topics: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Topics"
  }
});
 
module.exports = mongoose.model("Subjects", subjectSchema);