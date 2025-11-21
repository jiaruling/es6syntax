// let s = new Set([1, 2, 3, 2])
// console.log(s)

// let s = new Set([1, 2, 3, 2])
// s.add('imooc')
// s.add('es')
// console.log(s)

// s.delete(2)
// console.log(s)

// console.log(s.has('imooc'))
// console.log(s)

// s.clear()
// console.log(s)

// console.log(s.size)

// 遍历
// s.forEach(item => console.log(item))
// for (let item of s) {
//     console.log(item)
// }
// for (let item of s.keys()) {
//     console.log(item)
// }
// for (let item of s.values()) {
//     console.log(item)
// }
// for (let item of s.entries()) {
//     console.log(item[0], item[1])
// }

// let arr = [1, 2, 3, 4, 2, 3]
// let s = new Set(arr)
// console.log(s)


// // 合并去重 set->array
// let arr1 = [1, 2, 3, 4]
// let arr2 = [2, 3, 4, 5, 6]
// // let s = new Set([...arr1, ...arr2])
// // console.log(s)
// // // 使用扩展运算符的方式转换为数组
// // console.log([...s])
// // // 使用数组的静态方法转换为数组
// // console.log(Array.from(s))

// let s1 = new Set(arr1)
// let s2 = new Set(arr2)
// // let result = new Set(arr1.filter(item => s2.has(item)))
// // console.log(Array.from(result))

// let arr3 = new Set(arr1.filter(item => !s2.has(item)))
// let arr4 = new Set(arr2.filter(item => !s1.has(item)))
// // console.log(arr3)
// // console.log(arr4)
// console.log([...arr3, ...arr4])

let ws = new WeakSet()
console.log(ws)
const obj1 = {
    name: 'imooc'
}
const obj2 = {
    age: 5
}
const arr1 = [1, 2, 3]
ws.add(obj1)
ws.add(obj2)
ws.add(arr1)

// ws.add("imooc")
console.log(ws)

ws.delete(obj1)
console.log(ws)
console.log(ws.has(obj2))
// ws.forEach(item => console.log(item))
// TypeError: Invalid attempt to iterate non-iterable instance.
// for (let item of ws) {
//     console.log(item)
// }