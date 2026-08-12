//Object_methods_and_optional_chaining

//problem 10: safe nested access
let user1 = {
    name: "Nayon",
    address: {
        city: "Khulna",
    },
};
const getCity = (user) => {
    return user.address.city;
}
console.log(getCity(user1));