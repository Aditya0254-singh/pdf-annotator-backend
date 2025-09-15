const express = require('express');
const router = express.Router();
const path = require('path');
const fs = require('fs');
const auth = require('../middleware/auth');
const PDFFile = require('../models/PDFFile');
const Highlight = require('../models/Highlight');

router.get('/', auth, async (req, res) => {
  const list = await PDFFile.find({ owner: req.user._id }).sort({ createdAt: -1 });
  res.json(list);
});

router.get('/:uuid/file', auth, async (req, res) => {
  try {
    const pdf = await PDFFile.findOne({ uuid: req.params.uuid, owner: req.user._id });
    if (!pdf) return res.status(404).json({ msg: 'Not found' });
    const absolute = path.resolve(pdf.path);
    res.sendFile(absolute);
  } catch (err) { res.status(500).json({ msg: 'Server error' }); }
});

router.delete('/:uuid', auth, async (req, res) => {
  try {
    const pdf = await PDFFile.findOneAndDelete({ uuid: req.params.uuid, owner: req.user._id });
    if (!pdf) return res.status(404).json({ msg: 'Not found' });
    try { fs.unlinkSync(pdf.path); } catch(e){ console.warn('unlink failed', e.message); }
    await Highlight.deleteMany({ pdfUUID: req.params.uuid, user: req.user._id });
    res.json({ ok: true });
  } catch (err) { res.status(500).json({ msg: 'Server error' }); }
});

module.exports = router;
