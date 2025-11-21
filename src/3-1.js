// includes -> boolean
const arr = ['es6', 'es7', 'es8']
// console.log(arr.includes('es7')) // true
// console.log(arr.includes('es9')) // false
console.log(arr.includes('es7', 1)) // true，从索引为1的下标开始往后找
console.log(arr.includes('es7', 2)) // false，从索引为2的下标开始往后找
console.log(arr.includes('es7', -1)) // false，从最后一个元素开始往后找
console.log(arr.includes('es7', -2)) // true ，从倒数第二一个元素开始往后找

console.log(arr.indexOf('es8'))
console.log(arr.indexOf('es7') > -1)

const arr2 = ['es6', ['es7', 'es8'], 'es9']
console.log(arr2.includes(['es7', 'es8'])) // false
console.log(arr2.indexOf(['es7', 'es8'])) // -1

const arr3 = ['es6', 'es7', NaN, 'es8', 2]
console.log(arr3.includes(NaN)) // true
console.log(arr3.indexOf(NaN)) // -1

console.log(arr.includes('2')) // false
console.log(arr.indexOf('2')) // -1