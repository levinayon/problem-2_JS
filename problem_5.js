//arrow_function

//problem 5 :Arrow Function with default parameter and logic 
const calculateShipping = (orderAmount, shippingFee = 60)=>{
    if(orderAmount>=1000){
        return "Free Shipping"
    } else {
        return `Shipping Fee: ${shippingFee} Taka`
    }
}
console.log(calculateShipping(800));
console.log(calculateShipping(1800));