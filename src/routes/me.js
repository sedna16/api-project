const { Router } = require('express');

const router = Router();

router.get('/me', (req, res) => {
  if (!req.user) {
    return res.json({ authenticated: false });
  }

  res.json({
    authenticated: true,
    user: req.user,
  });
});

module.exports = router;
