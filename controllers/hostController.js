
const Home = require("../models/homes")
const Fav = require("../models/favhomes")


exports.registerHome= (req,res,next)=>{
    res.render('./host/registerHome',{editing:false})
}

exports.postAddHome = (req,res,next)=>{

const {houseName,address,price,contact,photourl} = req.body;
const home = new Home({houseName,address,price,contact,photourl})

home.save().then(()=>{
res.render('./host/submitSuccess')
});
}


exports.editHome= (req,res,next)=>{
const homeid = req.params.homeid;


    Home.findById(homeid).then((home)=>{
    res.render('./host/registerHome',{editing:true,home:home})
    })
    
}
exports.postEditHome = (req, res, next) => {
    
    const { id, houseName, address, contact, price, photourl } = req.body;

    Home.findByIdAndUpdate(id, {
        houseName,
        address,
        contact,
        price,
        photourl
    })
    .then(() => {
        res.redirect('/host/home');
    })
    
};
   

exports.getAddHome = (req,res,next)=>{
    Home.find().then((homes)=>{
  res.render('./host/hostHome',{homes})
    })
     
}
exports.postdelete =  (req,res,next)=>{
    const homeid = req.params.homeid;

   Home.findByIdAndDelete(homeid).then(()=>{
    Fav.findOneAndDelete({ homeid: homeid }).then(()=>{
res.redirect('/host/home')
    })
    })

    
}


