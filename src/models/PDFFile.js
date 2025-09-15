const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const PDFFileSchema = new Schema({
  uuid: { type: String, unique: true, required: true }, 
  filename: { type: String, required: true }, 
  serverFilename: { type: String, required: true }, 
  path: { type: String, required: true },
  owner: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  title: { type: String },
  uploadedAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('PDFFile', PDFFileSchema);
