//mixed_real_world_challenge

//problem 12: Cart total Calculator
const cartCalculator = (products) => {
    let totalItem = 0;
    let totalPrice = 0;
    for (let product of products){
        console.log(product, "product");
        //totalItem = totalItem * product.qty
        totalItem += product.qty;
        totalPrice = totalPrice + (product.price * product.qty)
    }
    console.log(totalItem, totalPrice);
    console.log(products);
};
const products = [
    {name: "Anime", price: 100, qty: 1, book: "One Piece"},
    {name: "Anime", price: 50, qty: 2, book: "Naruto"},
];
console.log(cartCalculator(products));