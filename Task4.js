function sortProducts(arr) {
  return arr.sort((y, z) => y.price - z.price);
}
 
let products = [
  { name: "Keyboard", price: 499 },
  { name: "Monitor", price: 8999 },
  { name: "Mouse", price: 299 }
];

console.log(sortProducts(products));