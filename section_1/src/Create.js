// const express=require('express')
// const app=express()


// app.use(express.json());
// const study=[]

// // user input
// app.post("/books",(req,res)=>{
//   study.push(req.body);
//   res.status(201).json({
//     message:"Book created successfully",
//     // study:study
//   })
// })

// // to show the user input

// app.get("/books",(req,res)=>{
//     res.status(200).json({
//         message:"Books retrieved successfully",
//         study:study
//     })
// })

// // delete the3 data

// app.delete("/books/:Index",(req,res)=>{
//   const Index= req.params.Index
//   delete study[Index]
//   res.status(200).json({
//     message:"Book deleted successfully",
//     study:study
//   })


// //   update the data

// app.patch("/books/:Index",(req,res)=>{
//    const Index=req.params.Index;
//    const name=req.body.name;
//    study[Index].name=name;
//    res.status(200).json({
//     message:"Book updated successfully"
//    })
// })
// })





// module.exports=app;

