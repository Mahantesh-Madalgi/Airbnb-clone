
const express = require('express');
const path = require('path');
const userRouter = express.Router();

const rootDir = require('../utils/pathutil');
const { userHome, homeDetails, bookHome, favList,addFavHome } = require('../controllers/storeController');



userRouter.get('/user/home',userHome)

userRouter.get('/user/home/home-details/:homeid',homeDetails)

userRouter.get('/user/home/booking/:homeid',bookHome)

userRouter.get('/user/home/favoritelist',favList)

userRouter.post('/user/home/favoritelist/:homeid',addFavHome)
 
exports.userRouter=userRouter;