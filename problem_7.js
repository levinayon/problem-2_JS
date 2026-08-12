//Object_and_array_destructuring

//problem 7: Nested response Extractor
const responseExtractor = (obj)=>{
    const {
        user: { name: userName, age = 23},

    } = obj
    //console.log(user);
    return{
        userName,
        age,
    };
}
console.log(responseExtractor({ user: { name: "Nayon", age: 22} }));