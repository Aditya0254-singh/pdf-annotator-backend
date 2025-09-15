const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const Highlight = require('../models/Highlight');

router.post('/', auth, async (req, res) => {

  try {
    const { pdfUUID, page, text, rects, note } = req.body;
    if (!pdfUUID || page == null || !text) {
      return res.status(400).json({ msg: 'Missing fields' });
    }
    const h = new Highlight({
      pdfUUID, page, text, rects, note, user: req.user._id
    });
    await h.save();
    res.json(h);
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: 'Server error' });
  }
});

router.get('/:pdfUUID', auth, async (req, res) => {
  try {
    const { pdfUUID } = req.params;
    const highlights = await Highlight.find({ pdfUUID, user: req.user._id });
    res.json(highlights);
  } catch (err) { res.status(500).json({ msg: 'Server error' }); }
});

router.put('/:id', auth, async (req, res) => {
  try {
    const h = await Highlight.findOneAndUpdate(
      { _id: req.params.id, user: req.user._id },
      req.body, { new: true }
    );
    res.json(h);
  } catch (err) { res.status(500).json({ msg: 'Server error' }); }
});

router.delete('/:id', auth, async (req, res) => {
  try {
    const h = await Highlight.findOneAndDelete({ _id: req.params.id, user: req.user._id });
    res.json({ ok: true });
  } catch (err) { res.status(500).json({ msg: 'Server error' }); }
});

module.exports = router;
