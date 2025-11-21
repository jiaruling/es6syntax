// let name = 'xiecheng'
// let age = 34
// let s = 'school'
// let obj = {
//     name,
//     age,
//     [s]: 'imooc',
// }
// console.log(obj)
// // obj.study()

// const obj = {
//   name: 'Alice',
//   sayHi: function() {
//     console.log(this.name)
//   }
// }
// obj.sayHi() // 输出：Alice

// const obj = {
//   name: 'Alice',
//   sayHi: () => {
//     console.log(this.name)
//   }
// }
// obj.sayHi() // 输出：undefined

// obj.sayHi() // 输出：undefined
// const obj = {
//   name: 'Alice',
//   sayHi() {
//     console.log(this.name)
//   }
// }
// obj.sayHi() // 输出：Alice

// let obj = {
//     name: 'xiecheng',
//     age: 34,
//     school: 'imooc'
// }
// for(let key in obj){
//     console.log(key, obj[key])
// }

// Object.keys(obj).forEach(key => {
//     console.log(key, obj[key])
// })


// Object.getOwnPropertyNames(obj).forEach(key => {
//     console.log(key, obj[key])
// })

// Reflect.ownKeys(obj).forEach(key => {
//     console.log(key, obj[key])
// })

// console.log(Object.is(2, '2'))
// console.log(Object.is(NaN, NaN))
// console.log(Object.is(+0, -0))
// let obj1 = {
//     name: 'xiecheng',
//     age: 34
// }
// let obj1 = {  // new Object()
//     name: 'xiecheng',
//     age: 34
// }

// let obj2 = { // new Object()
//     name: 'xiecheng',
//     age: 34
// }
// console.log(obj1 == obj2) // false
// console.log(Object.is(obj1, obj2)) // false
// let obj3 = obj1
// console.log(Object.is(obj1, obj3)) // true

// let x = {
//     a: 3,
//     b: 4
// }
// console.log('a' in x) // true
// console.log('aa' in x) // false

// let arr = [1, 2, 3]
// console.log(2 in arr) // true
// console.log(3 in arr) // false

let x = {
    a: 3,
    b: 4
}
// let y = {a: 1,c: 5, ...x}
// console.log(y)
let y = {
    c: 5,
    a: 6
}
Object.assign(y, x)
console.log(y)