require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const authRoutes = require('./routes/auth'); 
const uploadRoutes = require('./routes/upload');
const highlightRoutes = require('./routes/highlight');
const pdfRoutes = require('./routes/pdfs'); 
const path = require('path');

const app = express();
app.use(cors());
app.use(express.json());

app.use('/api/auth', authRoutes);
app.use('/api/upload', uploadRoutes);
app.use('/api/highlights', highlightRoutes);
app.use('/api/pdfs', pdfRoutes);

app.use('/uploads', express.static(path.join(__dirname, '..', 'uploads')));

const PORT = process.env.PORT || 4000;
mongoose.connect(process.env.MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => {
    app.listen(PORT, () => console.log(`Server running on ${PORT}`));
  }).catch(err => { console.error(err); process.exit(1); });
