const fs = require('fs');

const errorLogger = (err, req, res, next) => {
    const logMessage = `${new Date().toISOString()} - ${req.method} ${req.originalUrl} - Error: ${err.message}\n`;
    fs.appendFile('ErrorLogger.txt', logMessage, (error) => {
        if (error) {  
            console.error('Error writing to error log file:', error);
            res.status(500).json({
                error: error.message
            });
        }
        console.log(err);
        res.status(500).json({
            error: err.message
        });
    });
}

module.exports = errorLogger;