const express=require("express");
const student=require("./routes/student.routes");
const logger=require("./middleware/logger.middleware");
const app=express();

// app.get("/",(req,res)=>{
//     res.send("express created");
// });
app.use(express.json());
app.use(logger);
app.use("/api/student",student);

module.exports=app;
