//задача 1


function calculatePower(a, b) {

    if (b === 0) {
        throw new Error(")");
    }
    
    return a / b;
}
module.exports = calculatePower;


//задача 2


function swapCase(text) {
    let result = '';
    
    for (let i = 0; i < text.length; i++) {
        const char = text[i];
        
        if (char === char.toUpperCase()) {
            result += char.toLowerCase();
        } else {
            result += char.toUpperCase();
        }
    }
    
    return result;
}
module.exports = swapCase;


//задача 3



 const formatAddress = (street, city, country, index) => {
    const parts = [street, city, index, country];


    const filteredParts = parts.filter(part => part !== undefined && part !== null);
    
    return filteredParts.join(', ');
};
module.exports = formatAddress;

//задача 4

function getTimeOfDay(time) {
    if (typeof time !== 'number' || isNaN(time)) {
        return 0;
    }
    
    if (time < 0 || time > 23) {
        return 0;
    }
    
    if (time >= 0 && time <= 5) {
        return "Ночь";
    } else if (time >= 6 && time <= 11) {
        return "Утро";
    } else if (time >= 12 && time <= 17) {
        return "День";
    } else {
        return "Вечер";
    }
}
module.exports = getTimeOfDay;

//задача 5

function countLetter(text, symb) {
    let count = 0;
    
    for (let i = 0; i < text.length; i++) {
        if (text[i] === symb) {
            count++;
        }
    }
    
    return count;
}
module.exports = countLetter;
