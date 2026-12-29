const fs = require('fs');
const path = require('path');

exports.fetchImages = async (req, res, next) => {
    try{
        const uploadDir = path.resolve(__dirname, '..', 'public', 'images');
        const images = await fs.promises.readdir(uploadDir);
        console.log("Images : " + images);
        const altTextByImage = {
            'IMG_20200107_121855.jpg': 'selfie at metro',
            'IMG_20200107_124226.jpg': 'standing pose',
            'IMG_20200107_125013.jpg': 'airport conveyor belt',
            'IMG_20200107_151815.jpg': 'indigo plane',
            'IMG_20210909_110034.jpg': 'selfie smile'
        };
        const imageData = images.map(image => ({
            imgUrl: `/images/${encodeURIComponent(image)}`,
            alt: altTextByImage[image] || ''
        }));
        res.json({
            status : 'success',
            data : imageData
        });
    }
    catch(err){
        next(err);
    }
}
