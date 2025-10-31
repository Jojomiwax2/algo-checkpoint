
let sentence = "This is an example sentence.";

let length = sentence.length;
let wordCount = sentence.split(" ").length;
let vowelCount = 0;
let vowels = "aeiouAEIOU";
for (let char of sentence) {
    if (vowels.includes(char)) {
        vowelCount++;
    }
}
console.log("Length of the sentence: " + length);
console.log("Number of words in the sentence: " + wordCount);
console.log("Number of vowels in the sentence: " + vowelCount);
console.log("Original sentence: " + sentence);