//let_const_scope_and_templete_string

/*Problem 2: Receipt Generator (Template Strings)
Bulid a receipt genarator using template strings - take item name,
price, quantity as input, output formated multiline receipt
*/
function receiptGenerator(name, price, qty) {
    return `${name} x${qty} = ${price * qty} Taka`
}
console.log(receiptGenerator("Pen", 20, 3));
