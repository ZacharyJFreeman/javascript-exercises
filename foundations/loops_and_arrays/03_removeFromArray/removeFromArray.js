const removeFromArray = function( sampleArray, ...valuesToRemove) {

for (let i = 0; i < valuesToRemove.length; i++) {
    for (let index = 0; index < sampleArray.length; index++) {
            if (sampleArray[index] === valuesToRemove[i]) {
                sampleArray.splice(index,1)
                index = 0
            }
        }
    }
        console.log(sampleArray)
        return sampleArray
};

// Do not edit below this line
module.exports = removeFromArray;
