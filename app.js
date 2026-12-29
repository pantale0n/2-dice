
'use strict';

function random(min, max) {
    return Math.floor(Math.random() * (max - min + 1) + min);
}

console.log(random(1, 20)); // числа от 1 до 20
console.log(random(1, 2));  // только 1 или 2