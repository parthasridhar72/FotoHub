const fs = require('fs');
const path = require('path');

exports.fetchImages = async (req, res, next) => {
    try{
        const uploadDir = path.resolve(__dirname, '..', 'public', 'images');
        const images = await fs.promises.readdir(uploadDir);
        console.log("Images : " + images);
        res.json(images);
    }
    catch(err){
        next(err);
    }
}