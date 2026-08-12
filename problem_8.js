//Object_and_array_destructuring

//Problem 8: Swap and rest Extractor
let a = 5;
let b = 10;
[b, a] = [a, b];
console.log(a, b);

let nums = [10, 20, 30, 40, 50, 60]
let [first, second, ...rest ] = nums
console.log(first, second, rest);