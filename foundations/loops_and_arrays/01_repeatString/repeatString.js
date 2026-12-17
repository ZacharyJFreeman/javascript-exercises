const repeatString = function(repeatedText, iRepeats) {
   if (iRepeats < 0) {
         return "ERROR"
   }
    let result = ""
    for (let index = 0; index < iRepeats; index++) {
        result = result + repeatedText
    }
    return result
};

// Do not edit below this line
module.exports = repeatString;
