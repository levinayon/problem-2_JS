//Problem 19: Custom Sort - Descending Matters

const sortDescending = (nums)=>{
    console.log(nums);
    const nums2 = [...nums]
    const sortedNums = nums.sort((a,b)=>{
     return b-a;   
    })
    
    console.log("sortedNums ->", sortedNums);
}
const numbers = [1, 10, 2, 25, 3]
console.log("numbers before func call : ->", numbers);
console.log(sortDescending(numbers));