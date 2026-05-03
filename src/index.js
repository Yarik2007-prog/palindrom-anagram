"use strict";

function showPalindrom(palWord) {
    palWord = palWord.toLowerCase();

    palWord = palWord.replace(/\s+/g, "");

    let newPal = "";

    for (let i = palWord.length - 1; i >= 0; i--) {
        newPal += palWord[i];
    }

    if (palWord === newPal) {
        return true;
    }

    return false;
}

console.log(showPalindrom("A man a plan a canal Panama"));

console.log("===============================================");

function showAnagram(firstWord, secondWord) {
    firstWord = firstWord.toLowerCase().replace(/\s+/g, "");
    secondWord = secondWord.toLowerCase().replace(/\s+/g, "");

    if (firstWord.length !== secondWord.length) {
        return false;
    }

    let count = {};

    for (let i = 0; i < firstWord.length; i++) {
        let char = firstWord[i];
        count[char] = (count[char] || 0) + 1;
    }

    for (let i = 0; i < secondWord.length; i++) {
        let char = secondWord[i];

        if (!count[char]) {
            return false;
        }

        count[char]--;
    }

    return true;
}
console.log(showAnagram("казан", "наказ"));
