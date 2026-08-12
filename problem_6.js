//Arrow and Function

//Problem 6 : Arrow function with multiple condition
const getGrade = (mark)=>{
    if (typeof mark != "number"){
        return "Invalid";
    }
    if(mark >= 90){
        return "A+"
    } else if(mark >= 80){
        return "A"
    } else if(mark >= 60){
        return "B"
    } else {
        return "Fail"
    }
       
}
console.log(getGrade(30));
console.log(getGrade("Neel"));