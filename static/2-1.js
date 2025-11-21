// ES5及以前
// var a = 5 // 全局变量
// console.log(a)
// delete a 
// console.log(a)

// b = 6 // 是全局对象的一个属性
// console.log(b)
// delete b
// console.log(b)


// var a = 5 // 全局变量
// console.log(a)
// console.log(window.a)

// var x = 10;
// console.log(x); // 10

// function test() {
//   console.log(x); // 可以访问到 10
// }
// test();

// console.log(window.x); // 在浏览器中 => 10（var 会挂到全局对象上）

// function demo() {
//   var y = 20;
//   console.log(y); // 20
// }
// demo();

// console.log(y); // ❌ ReferenceError: y is not defined

// if (true) {
//   var z = 30;
// }
// console.log(z); // ✅ 30 —— var 会“穿透”代码块！, 实际上提升到了当前函数或全局作用域中

// let a = 10
// console.log(a)
// console.log(window.a)

// var b = 20
// console.log(b)
// console.log(window.b)

// var b = 10
// var b = 20
// console.log(b)

// let a = 10
// let a = 20
// console.log(a)

// console.log(a)
// let a = 5

// var a = 5
// if (true) {
//     a = 6
//     let a
// }

// function foo(a = b, b = 2){
//     console.log(a, b)
// }
// foo()

// for (let i = 0; i < 3; i++) {
//     console.log('循环内:' + i)
// }
// console.log('循环外:' + i)

// if (false) {
//     let a = 5
// }
// console.log(a)

// if (true) {
//     let a = 5
// }
// console.log(a)

// for (i = 0; i < 3; i++) {
//     setTimeout(function () {
//         console.log(i)
//     })
// }

// for (let i = 0; i < 3; i++) {
//     setTimeout(function () {
//         console.log(i)
//     })
// }

// for (var i = 0; i < 3; i++) {
//     console.log('循环内:' + i)
// }
// console.log('循环外:' + i)

for (var i = 0; i < 3; i++) {
    (function(j){
        setTimeout(function(){
            console.log(j)
        })
    })(i)
}