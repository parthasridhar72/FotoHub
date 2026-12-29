var express = require('express');
var multer = require('multer');
var path = require('path');
var controller = require('../Controller/FHController');

const router = express.Router();

const storageOps = multer.diskStorage({
    destination : function(req, file, cb){
        cb(null, 'public/images');
    },
    filename : function(req, file, cb){
        cb(null, path.join(Date.now() + '_' + file.originalname));
    },
    limits : {
        fileSize : 25 * 1024 * 1024 /* 25 MB */
    }
})
const upload = multer({
    storage : storageOps,
    mimeType : function(req, file, cb){
        const allowedMimeTypes = ['image/jpeg', 'image/png', 'image/gif'];
        if(allowedMimeTypes.includes(file.mimetype)){
            cb(null, true);
        }
        else{
            cb(new Error('Invalid file type. Only JPEG, PNG, and GIF are allowed.'));
        }
    }
});

router.get('/files', controller.fetchImages);

router.post('/upload', upload.array('image', 10), controller.uploadImage);

router.all('*', (req, res) => {
    res.status(404).json({
        error: 'Invalid Request'
    });
});

module.exports = router;