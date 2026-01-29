const express = require("express");
const app =express();
const mongoose=require("mongoose");
const port=4000;
const MANGO_URL="mongodb://127.0.0.1:27017/wanderlust";
const Listing=require("./models/listting.js")
const path=require("path");


main().then(()=>{
    console.log("connectin to db")
})
.catch(err => console.log(err));

async function main() {
  await mongoose.connect(MANGO_URL);
}

app.set("view engine","ejs");
app.set("views",path.join(__dirname,"views"))
app.use(express.urlencoded ({extended : true}))
app.get ("/",(req,res)=>{
    res.send("root is working")
});
app.listen(port ,() => {
    console.log(`server is start at ${port}`);
});

//index routr crud +> create 
app.get("/listings",async(req,res)=>{
   const allListings= await Listing.find({})
     //  res.render("/listings/index",{ allListings });
         res.render("listings/index",{ allListings });

    });
//show route 
app.get("/listings/:id" ,async (req,res)=> {
  let {id}=req.params;
  const listing =await Listing.findById(id);
  res.render("listings/show",{ listing})
    
})
// app.get("/listings/:id", async (req, res) => {
//   const { id } = req.params;
//   const listing = await Listing.findById(id);
//   res.render("listings/show", { listing });
// });




//app.get("/testListing" , async(req,res)=>{
//     let sample=new listing({
//         title:"My vila",
//         description:"by the beach",
//         price:1200,
//        location: "goa",
//        country:"India",
//     });
//     await sample.save();
//     console.log("sample was saved")
//     res.send("Successful testing");
// })



