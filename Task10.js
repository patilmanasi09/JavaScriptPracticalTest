function calculate(expr) {
  return Function("return " + expr)();
}

console.log(calculate("3 + 5 * 2 - 4 / 2")); 