const service=require("../services/service.logic");
const validate=(body)=>{
    if(!body.name || !body.department || !body.year){
        return "Fill all the required fields";

    }if(body.year<1 || body.year>4){
        return "give a valid year";
    }
};

const getstudent=(req,res)=>{
    const student=service.getallstudent();
    res.status(200).json({
        success:true,
        message:"the list of students",
        list:student    

    });
};
const getbyid=(req,res)=>{
    const id=Number(req.params.id);
    const stu=service.getstudentsbyid(id);
    if(!stu){
        return res.status(400).json({
            success:false,
        message:"student not found",

        });
    }
    res.status(200).json({
        success:true,
        message:"the sudent in id",
        student:stu

    });


};
const poststudent=(req,res)=>{
    const error=validate(req.body);
    if(error){
        return res.status(400).json({
        success:false,
        message:error
        });
    }
    
    const newstudent=service.insertstudent(req.body);
    res.status(201).json({
        success:true,
        message:"student added successfully",
        list:newstudent

    });

};
const updatestudent=(req,res)=>{
    const id=Number(req.params.id)
    const student=service.updatestudents(id,req.body);
    if(!student){
           return res.status(400).json({
        success:false,
        message:"not found",        
    });
    }
     const error=validate(req.body);
    if(error){
        return res.status(400).json({
        success:false,
        message:error
        });
    }
    
    // student.name=req.body.name,
    // student.department=req.body.department,
    // student.year=req.body.year

    res.status(200).json({
        success:true,
        message:"student updated successfully",
        list:student
    });
};
const deletestudent=(req,res)=>{
           const id=Number(req.params.id);
        const student=service.deletestudents(id);
        if(!student){
            return res.status(404).json({
                success:false,
                message:"The student not found"

            });
        }
        //students=students.filter((b)=> b.id !== id);//update only the existing array content only
        res.status(200).json({
             success:true,
            message:"Student deleted succesfully"
        });//find return an object but filter returns an array so check nee to be done with an array 

};
const searchstudent=(req,res)=>{
    const department=req.query.department;
    //const searchdept=fil(department);
    const filterstu=service.searchbydepart(department)//students.filter((s)=>{
    //     const studentdept=fil(s.department);
    //     return (searchdept === studentdept || searchdept.includes(studentdept) || studentdept.includes(searchdept));
    // }); //s.department === department);
    if(filterstu.length === 0){
        return res.status(400).json({
             success:false,
             message:"No student found in the department"
        });
    }
    res.status(200).json({
    success: true,
    students:filterstu
    });

};

const paging=(req,res)=>{
    const page=Number(req.query.page)||1;
    const limit=Number(req.query.limit)||5;


    const stupaged=service.pageingstudents(page,limit);

    res.status(200).json({
        success:true,
        page:page,
        limit:limit,
        totalstudent:stupaged.length,
        totalpage:Math.ceil(stupaged.length/limit),
        students:stupaged

    });
};


module.exports={
    getstudent,getbyid,poststudent,updatestudent,deletestudent,searchstudent,paging
}
