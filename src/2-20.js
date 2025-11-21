// ES5
// let obj = {}
// let newVal = ''
// Object.defineProperty(obj, 'name', {
//     get(){
//         console.log('get')
//         return newVal
//     },
//     set(val){
//         console.log('set')
//         // this.name = val
//         newVal = val
//     }
// })
// obj.name = 'es'
// console.log(obj.name)

// proxy
// let obj = {}
// let p = new Proxy(obj, {})
// obj.name = 'imooc'
// console.log(obj.name)
// for(let key in obj){
//     console.log(key)
// }

// get
// let arr = [7, 8, 9]
// arr = new Proxy(arr, {
//     get(target, prop) { // target是代理的数组, prop 是数组的下标
//         console.log(target, prop)
//         return prop in target ? target[prop] : 'error'
//     }
// })
// console.log(arr[1])
// console.log(arr[10])

// let dict = {
//     'hello': '你好',
//     'world': '世界'
// }
// dict = new Proxy(dict, {
//     get(target, prop) {  // target是代理的对象, prop 是对象的key
//         return prop in target ? target[prop] : prop
//     }
// })
// console.log(dict['world'])
// console.log(dict['imooc'])

// let arr = []
// arr = new Proxy(arr, {
//     set(target, prop, val) { // target是代理的数组, prop 是数组的下标， val 是数组的值
//         if (typeof val === 'number') { // 只能插入number类型的数据
//             target[prop] = val
//             return true
//         } else {
//             return false
//         }
//     }
// })
// arr.push(5)
// arr.push(6)
// console.log(arr[0], arr[1], arr.length) // 5 6 2

// has
// let range = {
//     start: 1,
//     end: 5
// }

// range = new Proxy(range, {
//     has(target, prop){  // target是代理的对象, prop 是参数
//         return prop >= target.start && prop <= target.end
//     }
// })
// console.log(2 in range)
// console.log(9 in range)

// ownKeys
// let obj = {
//     name: 'imooc',
//     [Symbol('es')]: 'es6',
//     _password: '***'
// }
// console.log(Object.getOwnPropertyNames(obj)) // ['name', '_password']
// console.log(Object.getOwnPropertySymbols(obj)) // [Symbol(es)]
// console.log(Object.keys(obj)) // ['name', '_password']
// for(let key in obj){
//     console.log(key) // name _password
// }

// let userinfo = {
//     username: 'xiecheng',
//     age: 34,
//     _password: '***'
// }
// userinfo = new Proxy(userinfo, {
//     ownKeys(target) { // target是代理的对象
//         return Object.keys(target).filter(key => !key.startsWith('_')) // 保护私有属性
//     }
// })

// for (let key in userinfo) {
//     console.log(key) // username age
// }
// console.log(Object.keys(userinfo)) // ['username', 'age']


// let user = {
//     name: 'xiecheng',
//     age: 34,
//     _password: '***'
// }
// user = new Proxy(user, {
//     get(target, prop) {
//         if (prop.startsWith('_')) {
//             throw new Error('不可访问')
//         } else {
//             return target[prop]
//         }
//     },
//     set(target, prop, val) {
//         if (prop.startsWith('_')) {
//             throw new Error('不可访问')
//         } else {
//             target[prop] = val
//             return true
//         }
//     },
//     deleteProperty(target, prop) { // 拦截删除
//         if (prop.startsWith('_')) {
//             throw new Error('不可删除')
//         } else {
//             delete target[prop]
//             return true
//         }
//     },
//     ownKeys(target) {
//         return Object.keys(target).filter(key => !key.startsWith('_'))
//     }
// })
// console.log(user.age)
// // console.log(user._password)
// user.age = 18
// console.log(user.age)
// try {
//     user._password = 'xxx'
// } catch(e){
//     console.log(e.message)
// }

// try {
//     delete user.age
//     delete user._password
// } catch (e) {
//     console.log(e.message)
// }
// console.log(user.age)

// for(let key in user){
//     console.log(key)
// }


// apply
// let sum = (...args) => {
//     let num = 0
//     args.forEach(item => {
//         num += item
//     })
//     return num
// }

// sum = new Proxy(sum, {
//     apply(target, thisArg, args) { // target 原始函数本体, thisArg 此次调用绑定的 this 值，args 调用时传入的参数列表，始终是数组形式
//         return target(...args) * 2
//     }
// })
// console.log(sum(1, 2)) // 普通调用thisArg → undefined（严格模式）
// console.log(sum.call(null, 1, 2, 3)) // thisArg --> null
// console.log(sum.apply(null, [1, 2, 3])) // thisArg --> null

// construct  new
let User = class {
    constructor(name) {
        this.name = name
    }
}
User = new Proxy(User, {
    construct(target, args, newTarget) {
        console.log('construct')
        return new target(...args)
    }
})
console.log(new User('imooc'))

// class A {
//     constructor() {
//         console.log("A constructor");
//     }
// }

// class B extends A {
//     constructor() {
//         super();
//         console.log("B constructor");
//     }
// }

// // 用 Proxy 包裹 A
// A = new Proxy(A, {
//     construct(target, args, newTarget) {
//         console.log("=== construct trap triggered ===");
//         console.log("target === A ?", target === A); // true
//         console.log("newTarget === B ?", newTarget === B); // 在 new B() 时这里为 true
//         console.log("newTarget === proxy A ?", newTarget === A); // false

//         // 必须使用 Reflect.construct，才能保持正确的继承关系
//         return Reflect.construct(target, args, newTarget);
//     }
// });

// const b = new B();
// console.log(b);
