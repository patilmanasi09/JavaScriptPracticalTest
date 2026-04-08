function UserName(Age) {
    return Age.filter(user => user.age > 18);
}
let Age = [
    { name: "Alice", age: 22 },
    { name: "Bob", age: 17 },
    { name: "Charlie", age: 19 }
];

let result = UserName(Age);
console.log(result);