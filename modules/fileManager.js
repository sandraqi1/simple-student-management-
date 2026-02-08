const fs= require('fs');
const path= require('path');
const logger= require('./logger');
const filePath =path.join(__dirname,'../students/students.json');
 //read studetns
 function getStudents(){
    const data = fs.readFileSync(filePath,'utf8');
    return JSON.parse(data);
 }
 // add student
 function addStudent(name,age){
    const students = getStudents();
    const newStudents={
        id:students.length +1,
        name,
        age
    };
    students.push(newStudents);
    fs.writeFileSync(filePath,JSON.stringify(students,null,2));
    logger.emit('log',`Student added: ${name}`);
 }
 //delete student
 function deleteStudent(id){
    let students= getStudents();
    students =students.filter(student =>student.id !== id);
    fs.writeFileSync(filePath,JSON.stringify(students,null,2));
    logger.emit('log','Student deleted with ID:${ID}');
 }
 module.exports ={
    getStudents,
    addStudent,
    deleteStudent
 };