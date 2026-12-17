const reverseString = function(textToReverse) {
    let textArray = textToReverse.split("")

    let reversedText = ""
    for (let index = textArray.length - 1; index >= 0; index--) {
      reversedText = reversedText + textArray[index];

    }
    return reversedText;
};

// Do not edit below this line
module.exports = reverseString;
