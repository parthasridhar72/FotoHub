const fs = require('fs');

const requestLogger = (req, res, next) => {
    const logMessage = `${new Date().toISOString()} - ${req.method} ${req.originalUrl}\n`;
    fs.appendFile('RequestLogger.txt', logMessage, (err) => {
        if (err) {
            console.error('Error writing to request log file:', err);
            res.status(500).json({ 
                error: err.message 
            });
        }
    });
    next();
}

module.exports = requestLogger;