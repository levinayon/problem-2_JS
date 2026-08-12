//mixed_real_world_challenge

//Problem 11: Add grade to each student (Without Changing Orginal)
const addGrade = (students) => {
    const modifiedStudents = students.map((students) => {
        console.log(students, "students");
        const {name, marks} = students
        const newStudentsWithGrade = { name, marks};
        if(marks >= 90){
            newStudentsWithGrade.grade = "A+";
        } else if (marks >= 80){
            newStudentsWithGrade.grade = "A";
        } 
        else if (marks >= 70){
            newStudentsWithGrade.grade = "A-";
        } 

        return newStudentsWithGrade
    });
    console.log(modifiedStudents, "modifiedStudents")
    //const students2 = [...students]
   // console.log(students);
   // students[0].name = "Maitra"
};
let students = [
    { name: "Nayon", marks: 90},
    { name: "Neel", marks: 85},
]
console.log(addGrade(students));
//console.log(students);