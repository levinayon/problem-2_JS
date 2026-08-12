//let_const_scope_and_templete_string

//Problem-1:Fix the bug
//Rewrite using let to fix the output

//var status = "Order Placed";
//for (var i = 1; i <= 3; i++){
    //var status = "Processing Item" + i;
    //console.log(status);
//}
//console.log("Final Status:", status);
//if i use var then output show the Final Status output: Processing Item
//if i use let then output show the Final Status output: Order Placed
let status = "Order Placed";
for (var i = 1; i <= 3; i++){
    let status = "Processing Item" + i;
    console.log(status);
}
console.log("Final Status:", status);