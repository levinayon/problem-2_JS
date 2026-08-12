//Default parameters and spread rest

//problem 4:Merge and Duplicate Arrays
let arr1 = [10, 20, 30, 40, 50]
let arr2 = [50, 60, 20, 90]
let mergedArr = [...arr1, ...arr2]
console.log(mergedArr);

let newArr = [];
for(let i = 0; i < mergedArr.length; i++){
    if(!newArr.includes(mergedArr[i])){
        newArr.push(mergedArr[i]);
    }
}
console.log(newArr);