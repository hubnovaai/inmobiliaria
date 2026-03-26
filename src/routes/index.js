'use strict';

const express = require('express');
const router  = express.Router();

router.get('/', (_req, res) => {
  res.render('index', { title: 'ListaPro — Crea tu ficha inmobiliaria' });
});

module.exports = router;
