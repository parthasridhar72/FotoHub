var express = require('express');
var controller = require('../Controller/FHController');

const router = express.Router();

router.get('/files', controller.fetchImages);

router.all('*', (req, res) => {
    res.status(404).json({
        error: 'Invalid Request'
    });
});

module.exports = router;