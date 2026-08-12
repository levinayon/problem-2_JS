//chaining_array_methods_filtered_cart_total

//Problem 17:Filtered Cart total
let getExpensiveItemsTotal = (cart, minPrice)=>{
    //let total = 0;
    for(let product of cart){
        console.log(product);
        if(product.price >= minPrice){
            total = total + (product.price * product.qty);
        }
    }
        let modifiedProducts = filteredProducts.map(
             (product) => product.price * product.qty,
        );
        let total = modifiedProducts.reduce(
            (accumulator, currentValue) => accumulator + currentValue, 0,
        );
    console.log(modifiedProducts);
   // return total
}
let cart =[
    {name: "Pen", price: 20, qty: 3},
    {name: "Notebook", price: 40, qty: 2},
    {name: "Pencil", price: 30, qty: 4},
]
console.log(getExpensiveItemsTotal(cart, 500));