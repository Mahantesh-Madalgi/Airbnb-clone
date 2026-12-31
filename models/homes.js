
const { default: mongoose } = require("mongoose");
/*

    save()
    fetchAll()
    homedetails
    editHome
    deletehome


*/

const homeschema= new mongoose.Schema({
  houseName : {type:String,required :true},
  address : {type:String,required :true},
  price : {type:Number,required :true},
  contact : {type:Number,required :true},
  photourl : String,
}
)
const Home = mongoose.model('Home',homeschema)

module.exports = Home
