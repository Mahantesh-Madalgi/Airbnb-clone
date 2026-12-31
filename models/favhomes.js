const { default: mongoose } = require("mongoose");

const Favhomeschema= new mongoose.Schema({
 homeid :{
    type: mongoose.Schema.Types.ObjectId,
    ref : 'Home',
    required : true,
    unique : true
 } 
}
)
const Fav = mongoose.model('Fav',Favhomeschema)

module.exports = Fav

// class Fav {
//     static addFav(favid,callback){
//     const homePath = path.join(rootDir, "data", "homeData.JSON");
//     const favPath = path.join(rootDir, "data", "favList.JSON");

//     fs.readFile(homePath,(error,data)=>{
//         if (error){
//             return callback(null)
//         }

//         const allhomes=JSON.parse(data)
//         const selected=allhomes.find((home)=> home.id===favid)

//         if(!selected){
//             return callback(null)
//         }

//          fs.readFile(favPath,(error,data)=>{

//         let allfav =[]

//         if (error){
//             return callback(null)
//         }
//         allfav=JSON.parse(data);

//  const alreadyexists = allfav.some(
//     element => element.id === selected.id
// );
//    if(alreadyexists){
//     return callback(allfav)
//    }

//          if(!alreadyexists){
//         allfav.push(selected)
//         fs.writeFile(favPath,JSON.stringify(allfav),(error)=>{
//             if(error){
//             console.log("some error occured during favourate file transfer",error)

//             }
//             return callback(allfav)
//         })
        
//     }

//     })

//     })
    
   
  

//     }


//     static readfav(callback){
//     const favPath = path.join(rootDir, "data", "favList.JSON");
//         fs.readFile(favPath,(error,data)=>{
//             if(error){
//                 return callback([])
//             }
//             else{
//                 try{
//         callback(JSON.parse(data))
       
//       }
//       catch(error){
//          callback([]);
//       }
       
//             }
          
//         })



//     }
// }

// module.exports={Fav}
