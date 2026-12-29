
'use strict';

function randomDice(fn, value) {
    const dice = [
        {name: 'D4', min: 1, max: 4},
        {name: 'D6', min: 1, max: 6},
        {name: 'D8', min: 1, max: 8},
        {name: 'D10', min: 1, max: 10},
        {name: 'D12', min: 1, max: 12},
        {name: 'D14', min: 1, max: 14},
        {name: 'D16', min: 1, max: 16},
        {name: 'D20', min: 1, max: 20}
    ];

    const arrRes = dice.find(c => c.name === value); 
    if (!arrRes) {
        null;
    } else {
        arrRes;
    };
    //return arrRes;
    return fn(arrRes.min, arrRes.max);
};

function random(min, max) {
    return Math.floor(Math.random() * (max - min + 1) + min);
}

console.log(randomDice(random, 'D4'));