//Default parameters and spread rest

//problem 3: Flexible total calculator
function calculateTotal(discount, ...prices){
    if(!discount){
        discount = 5;
    }
    console.log(discount, prices);
    let total = 0;
    for(let i = 0; i<prices.length; i++){
        total += prices[i]
    }
    let discountAmount = (total * discount) / 100;
    console.log(discountAmount);
    console.log(total);
    let totalAfterDiscountApply = total - discountAmount;
    console.log(totalAfterDiscountApply);
}
calculateTotal(null, 10, 100, 200, 300, 400);