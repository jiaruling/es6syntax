// console.log(sum(4, 5))

// function sum(x, y) {
//     return x + y
// }

// console.log(sum(6,7))
// let sum = function(x, y){
//     return x + y
// }

// console.log(sum(6,7))

// let sum = (x, y) => {
//     return x + y
// }
// let sum = (x, y) => x + y
// console.log(sum(3, 4))

// let x = x => x

// let x = function(x){
//     return x
// }

// let x = function(x){
//     return x
// }

// let oBtn = document.querySelector('#btn')
// oBtn.addEventListener('click', function () {
//     let self = this
//     console.log(this)
//     setTimeout(function () {
//         console.log(self)
//     }, 1000)
// })


// let oBtn = document.querySelector('#btn')
// oBtn.addEventListener('click', function () {
//     console.log(this)
//     setTimeout(() => {
//         console.log(this)
//     }, 1000)
// })

// function show() {
//     console.log(this)
// }

// let obj = { show }

// obj.show()     // this → obj
// show()         // this → window（或 undefined，严格模式下）

// function People(name, age){
//     console.log(this)
//     this.name = name
//     this.age = age
// }
// let p1 = new People('xiecheng', 34)
// console.log(p1)

// let People1 = (name, age) => {
//     console.log(this)
//     this.name = name
//     this.age = age
// }
// let p1 = new People1('xiecheng', 34)
// console.log(p1)


// let foo = () => {
//     console.log(arguments)
// }
// foo(1, 2, 3)


let foo = (...args) => {
    // console.log(arguments)
    console.log(args)
}
foo(1, 2, 3)