const express=require("express");
const {getstudent,getbyid,poststudent,updatestudent,deletestudent,searchstudent, paging}=require("../controller/student.controller");
const router=express.Router();


router.get("/",getstudent);
router.get("/search",searchstudent);
router.get("/page",paging);
router.get("/:id",getbyid);

router.post("/",poststudent);
router.put("/:id",updatestudent);
router.delete("/:id",deletestudent);


module.exports=router;