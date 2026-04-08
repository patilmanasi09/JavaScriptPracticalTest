function word(text) {
    let taskText = text
        .toLowerCase()
        .replace(/[^\w\s]/g, ""); 

    let words = taskText.split(" ");

    let result = {};

    words.forEach(word => {
        if (word) {
            result[word] = (result[word] || 0) + 1;
        }
    });

    return result;
}

let input2 = "Learning JavaScript is fun! Fun and easy to learn JavaScript.";
console.log(word(input2));