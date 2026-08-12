//find_reduce_user_lookup_and_cart_total

// problem 16:Shopping cart total reduce
let getCartTotal = (cart)=>{
    let total = cart.reduce((accumulator, elem)=> {

console.log(accumulator, elem);
return accumulator + (elem.price * elem.qty)
    }, 0)
    return total
}
let cart =[
    {name: "Pen", price: 20, qty: 3},
    {name: "Notebook", price: 40, qty: 2},
    {name: "Pencil", price: 30, qty: 4},
]
console.log(getCartTotal(cart));