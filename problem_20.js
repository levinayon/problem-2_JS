//Problem 20: Fix the Mutation Bug - Discount Preview
//const previewDiscount = (cart) =>{
   // return sort.map((item) =>{
     //   item.price = item.price - item.price * 0.1;
     //   return item;
  //  });
//};
//let cart = [
   // { name: "Pen", Price: 100},
   // { name: "Notebook", Price: 200},
//];
//console.log("Before:", cart);
//console.log("Preview:", cart);
//console.log("After:", cart);

//Fix Version
const previewDiscount = (cart) => {
    console.log(cart);
    const updatedCart = cart.map((item)=> {
        console.log(item, "item");
        return {
            name: item.name,
            price: item.price - (item.price * 0.1)
        };
    });
    console.log(updatedCart, "updatedCart");
};
let cart = [
    { name: "Pen", Price: 100},
    { name: "Notebook", Price: 200},
];
console.log("Before:", cart);
console.log("Preview:", previewDiscount(cart));
console.log("After:", cart);