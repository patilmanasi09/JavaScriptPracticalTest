function task(str) {
  return str
    .toLowerCase()
    .replace(/[^a-z0-9 ]/g, "")
    .replace(/\s+/g, "-");     
}
console.log(task("Learn JavaScript in 30 Days!"));
