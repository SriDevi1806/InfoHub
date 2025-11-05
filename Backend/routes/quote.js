const express = require('express');
const router = express.Router();


const quotes = [
'Dream big. Start small. Act now.',
'Push boundaries. Create impact.',
'Discipline beats motivation.',
'Focus on progress, not perfection.',
];


router.get('/', (req, res) => {
const random = quotes[Math.floor(Math.random() * quotes.length)];
res.json({ quote: random });
});


module.exports = router;