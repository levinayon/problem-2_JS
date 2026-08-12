//map_filter_bulk_discount_and_passing_students

//problem 13: Bulk discount Applier
let applyDiscount = (prices, discountRate = 0) => {
    let priceAfterDiscount = prices.map((elem, ind, arr) => {
    console.log(ind, elem);
    const discountPrice = elem - (elem*discountRate)/100;
    return discountPrice
    });
    console.log(priceAfterDiscount);
    //console.log(discountPrice);
};
let productPrices = [500, 1000, 600, 5000, 700];
console.log(applyDiscount(productPrices, 20));
console.log(productPrices);