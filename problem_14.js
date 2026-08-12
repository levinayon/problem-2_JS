//map_filter_bulk_discount_and_passing_students

//Problem 14: Passing students Filter
let getPassingStudents = (students, threshold)=> {
    let filterStudents = students.filter(student => {
        console.log(student);
        if(student.marks>=threshold){
            return true;
        }else{
            return false;
        }
        return student.marks>=threshold
    });
    console.log(filterStudents);
}
let students = [
    { name: "Nayon", marks: 80},
    { name: "Neel", marks: 68},
    { name: "Labib", marks: 75},
    { name: "Sourov", marks: 40},
]
console.log(getPassingStudents(students));