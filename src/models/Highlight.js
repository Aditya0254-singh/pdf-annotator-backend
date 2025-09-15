const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const HighlightSchema = new Schema({
  pdfUUID: { type: String, required: true },
  user: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  page: { type: Number, required: true },
  text: { type: String, required: true },
  rects: { type: Array, default: [] }, 
  color: { type: String, default: '#ffff00' },
  note: { type: String },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Highlight', HighlightSchema);
