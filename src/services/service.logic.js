let students=[
    {id:1,name:"abi",department:"CSE",year:3},
    {id:2,name:"bala",department:"IT",year:1}
];
const fil=(text)=>{
    return text.toLowerCase().replace(/\s/g,"");

};

const getallstudent=()=>{
    return students;
};
const getstudentsbyid=(id)=>{
    return students.find((s)=> s.id === id);
};
const insertstudent=(body)=>{
    const student={
        id:students.length+1,
        name:body.name,
        department:body.department,
        year:Number(body.year)
    }
    students.push(student);
    return student;
};
const updatestudents=(id,body)=>{
    const stu=students.find((s)=> s.id === id);
    if(!stu){
        return null;
    }
    stu.name=body.name;
    stu.department=body.department;
    stu.year=Number(body.year);
    return stu;
};
const deletestudents=(id)=>{
    const stu=students.find((s)=> s.id === id);
    if(!stu){
        return null;
    }
    students=students.filter((s)=> s.id !== id);
    return students;
};
const searchbydepart=(department)=>{
    const student=fil(department);
    const searchstu=students.filter((s)=>{
        const stu=fil(s.department);
        return student===stu || student.includes(stu) || stu.includes(student); 
    });
    return searchstu;

}; 
const pageingstudents=(page,limit)=>{
    const start=(page-1)*limit;
    const end=page*limit;
    const stupage=students.slice(start,end);
    return {
        totalstudent:stupage.length,
        totalpage:Math.ceil(students.length/limit),
        students:stupage
    };


};
module.exports={
    getallstudent,getstudentsbyid,updatestudents,insertstudent,deletestudents,searchbydepart,pageingstudents
}
