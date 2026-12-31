const express = require('express')
const hostRouter = express.Router();
const path = require('path');
const rootDir = require('../utils/pathutil')

const homecontroller = require('../controllers/hostController')

hostRouter.get('/host/home', homecontroller.getAddHome )

hostRouter.get('/host/home/register',homecontroller.registerHome)

hostRouter.post('/host/home/register/submited',homecontroller.postAddHome)

hostRouter.get('/host/home/edithome/:homeid',homecontroller.editHome)

hostRouter.post('/host/home/edited',homecontroller.postEditHome)

hostRouter.post('/host/home/delete/:homeid',homecontroller.postdelete)
exports.hostRouter=hostRouter;
