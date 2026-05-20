const { Router } = require('express');
const axios = require('axios');

const router = Router();

const QUOTABLE_URL = 'https://api.quotable.io/random';

router.get('/external', async (req, res, next) => {
  try {
    const { data } = await axios.get(QUOTABLE_URL, { timeout: 5000 });
    res.json({ source: 'quotable', data });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
