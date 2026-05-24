
const app=require('../New folder/src/app.js');
const connectDB=require('../New folder/Db/db.js');

connectDB();


// const PORT=3000;





app.listen(PORT,()=>{
    console.log(`Server is running on port http://localhost:${PORT}`);
});