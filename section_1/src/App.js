const express=require('express');
const notemodel=require("../Models/note.model.js");

const app=express();
// create middleware

app.use(express.json());

app.post("/notes", async(req,res)=>{
    const data=req.body
    await notemodel.create({
        name:data.name,
        Age:data.Age,
    })
    res.status(201).json({
        message:"Note created successfully"
    })
})


app.get("/notes",async(req,res)=>{
   const datas= await notemodel.find();
   res.status(200).json({
    message:"Notes retrieved successfully",
    datas:datas
   })
})



// ...................using find methoed

// app.get("/notes/:Age",async(req,res)=>{
//    const datas= await notemodel.find({
//  Age:req.params.Age

//    });
//    res.status(200).json({
//     message:"Notes retrieved successfully",
//     datas:datas
//    })
// })

//.............. using of findone() method

// app.get("/notes/:name",async(req,res)=>{
//    const datas= await notemodel.findOne({
//     name:req.params.name
//    });
//    res.status(200).json({
//     message:"Notes retrieved successfully",
//     datas:datas
//    })
// })


app.delete("/notes/:id",async(req,res)=>{
    const id=req.params.id;

    await notemodel.findOneAndDelete({
        _id:id
    })
    res.status(200).json({
        message:"Note deleted successfully"
    })
})



app.patch("/notes/:id",async(req,res)=>{
    const id=req.params.id;

    const Age=req.body.Age;

    await notemodel.findOneAndUpdate({_id:id},{Age:Age})


    res.status(200).json({
        message:"The Age updated successsfully"
    })
})





module.exports=app;