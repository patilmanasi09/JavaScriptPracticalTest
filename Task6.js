function arrayOfWords(words) {
    let res = {};
    for (let i = 0; i < words.length; i++) {
        let len = words[i].length;
        if (!res[len]) {
            res[len] = [];
        }
        res[len].push(words[i]);
    }
    return res;
}
let name1 = ["dog", "apple", "Sun", "table", "cat", "pie"];
let result = arrayOfWords(name1);
console.log(result);

