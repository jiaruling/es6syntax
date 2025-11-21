// // DOM
// let divs = document.getElementsByTagName('div')
// console.log(divs) // HTMLCollection
// console.log(divs instanceof Array) // false

// let divs2 = document.getElementsByClassName('xx')
// console.log(divs2) // HTMLCollection
// console.log(divs instanceof Array) // false

// let divs3 = document.querySelectorAll('.xx')
// console.log(divs3) // NodeList
// console.log(divs3 instanceof Array) // false
// // divs3.push(123) // not a function

// // slice
// let arr = Array.prototype.slice.call(divs3)
// console.log(arr)
// console.log(arr instanceof Array)
// arr.push(123)
// console.log(arr)

// function foo(){
//     console.log(arguments)
//     console.log(arguments instanceof Array)
// }
// foo(1, 'imooc', true)

// 定义一个伪数组
// let arrayLike = {
//     0: 'es6',
//     1: 'es7',
//     2: 'es8',
//     length: 3
// }
// console.log(arrayLike instanceof Array) // false
// let arr = Array.from(arrayLike) // 转换为数组
// console.log(arr instanceof Array) // true
// arr.push('es9')
// console.log(arr)

// let arr = new Array(1, 2)
// console.log(arr)

// let arr1 = new Array(3)
// console.log(arr1)

// let arr = Array.of(1, 2)
// console.log(arr)

// let arr1 = Array.of(3)
// console.log(arr1)

// let arr = Array.of(1, true, 'imooc', [1, 2, 3], {
//     name: 'xiecheng'
// })
// console.log(arr)


// let arr = [1, 2, 3, 4, 5]
// console.log(arr.copyWithin(1, 3))

// let arr = new Array(3).fill(7)
// console.log(arr)

// let arr = [1, 2, 3, 4, 5]
// // arr.fill('imooc', 1, 3)
// arr.fill(0)
// console.log(arr)

console.log(NaN == NaN)

let arr = [1, 2, 3, NaN]
console.log(arr.indexOf(2))
console.log(arr.indexOf(NaN))
console.log(arr.includes(NaN))
console.log(arr.includes(2))
console.log(arr.includes(4))