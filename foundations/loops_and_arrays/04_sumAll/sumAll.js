const sumAll = function( a, b) {
    if (Number.isInteger(a) && Number.isInteger(b)) {
        if (a < 0 || b < 0) {
        return "ERROR"
        }
    } else {
        return "ERROR"
    }
    if (a < b) {
        let temp = a
        a = b
        b = temp
    }

    console.log(`a = ${a}`)
    console.log(`b = ${b}`)
    let sumResult = 0

    for (let index = b; index-1 < a; index++) {
        sumResult += index
    }
    return sumResult

};

// Do not edit below this line
module.exports = sumAll;
