var express = require('express');
var path = require('path');
var cookieParser = require('cookie-parser');
var logger = require('morgan');
const bodyParser = require('body-parser');
const router = require('./routes/routing');
const requestLogger = require('./Utilities/requestLogger');
const errorLogger = require('./Utilities/errorLogger');
const cors = require('cors');



var app = express();


app.use(logger('dev'));
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, 'public')));
app.use(cors());


app.use(requestLogger);
app.use('/', router);
app.use(errorLogger);

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Server listening in port ${PORT}`);
    
})


module.exports = app;
