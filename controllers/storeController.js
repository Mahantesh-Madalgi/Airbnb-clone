const Home = require("../models/homes")
const Fav = require("../models/favhomes")

exports.userHome = (req,res,next)=>{
   Home.find().then((homes)=>{
     res.render('./store/userHome',{homes})  
});
}

exports.homeDetails = (req,res,next)=>{
    const homeid = req.params.homeid;

    Home.findById(homeid).then((home)=>{
        console.log(home)
    
        if(!home){
            console.log('homeNotFound')
            res.redirect('/user/home')
        }

        else{
             res.render('./store/home-detail',{home})
        }
    
})
    
;

}
exports.bookHome = (req,res,next)=>{
     const homeid = req.params.homeid;
    
    Home.findById(homeid).then((home)=>{
        console.log(home)
    
        if(!home){
            console.log('homeNotFound')
            res.redirect('/user/home')
        }

        else{
             res.render('./store/bookPage',{home})
        }
    
})
}

exports.favList = (req,res,next)=>{
    
    Fav.find()
    .populate('homeid')
    .then((favHomes) => {
        res.render('./store/favList',{favHomes});
    })
        


}

exports.addFavHome =(req,res,next)=>{
    const homeid = req.params.homeid;
    const fav = new Fav({
        homeid:homeid
    })

    fav.save().then(()=>{

        res.redirect('/user/home/favoritelist')
    }).catch((error)=>{
        console.log("some error occured redirecting to home",error)
        res.redirect('/user/home');
    })


}

