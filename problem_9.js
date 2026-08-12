//Object_methods_and_optional_chaining

//Problem 1: Most expensive product
const getMostExpensiveProduct = (product)=>{
    const keys = Object.keys(product)
    let highest = 0;
    let expensiveProductName =  "";
    for(let key of keys){
        if(highest < product[key]){
            highest = product[key];
        }
        //console.log(key, product[key]);
    }
    console.log(highest);
    return expensiveProductName;
}
console.log(getMostExpensiveProduct({ pen: 20, book: 30, pencil: 10}));