//find_reduce_user_lookup_and_cart_total

//Problem 15: user Lookup by ID
let findUserById = (users, id)=>{
    let expectedUser = users.find(user=> {
        console.log(user, 'user');
        return user.id === id
    });
    if(expectedUser){
        return expectedUser;
    } else {
        return "User not Found";
    }
    //console.log(expectedUser, "expectedUser");
};
let users = [
    { id: 1, name: "Nayon" },
    { id: 2, name: "Sourov" },
    { id: 3, name: "Labib" },
    { id: 4, name: "Neel" },
];
console.log(findUserById(users, 4));