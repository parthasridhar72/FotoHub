const fs = require('fs');
const path = require('path');

exports.fetchImages = async (req, res, next) => {
    try{
        const uploadDir = path.resolve(__dirname, '..', 'public', 'images');
        const images = await fs.promises.readdir(uploadDir);
        console.log("Images : " + images);
        const imageUrls = images.map(image => `/images/${encodeURIComponent(image)}`);
        res.json({
            status : 'success',
            data : imageUrls
        });
    }
    catch(err){
        next(err);
    }
}