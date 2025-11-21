// const obj = {
//     name: 'imooc',
//     course: 'es'
// }

// const desc = Object.getOwnPropertyDescriptors(obj)
// console.log(desc)

const obj = {}
Reflect.defineProperty(obj, 'name', {
    value: 'xiecheng',
    writable: false,
    configurable: true,
    enumerable: true
})
Reflect.defineProperty(obj, 'age', {
    value: 34,
    writable: true,
    configurable: true,
    enumerable: false
})

console.log(obj)
obj.name = 'zhangsan'
console.log(obj)
delete obj.name
console.log(obj)
for(let key in obj){
    console.log(key)
}