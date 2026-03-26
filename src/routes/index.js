'use strict';

const express = require('express');
const router  = express.Router();

router.get('/', (_req, res) => {
  res.json({ message: 'ListaPro API v2.0.0 (SPA)', status: 'online' });
});

module.exports = router;
